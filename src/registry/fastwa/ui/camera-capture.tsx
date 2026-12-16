"use client"

import * as React from "react"
import { CameraOff } from "lucide-react"
import { IcClose } from "@/registry/fastwa/icons/ic-close"
import { IcPhotoCamera } from "@/registry/fastwa/icons/ic-photo-camera"
import { IcSendFilled } from "@/registry/fastwa/icons/ic-send-filled"
import { IcUndo } from "@/registry/fastwa/icons/ic-undo"

import { cn } from "@/lib/utils"
import { Button } from "@/registry/fastwa/ui/button"
import { Spinner } from "@/registry/fastwa/ui/spinner"

type CameraStatus = "loading" | "recording" | "captured" | "denied" | "missing"

/**
 * Opens the webcam for CameraCapture. It stops as soon as a photo is taken and
 * when the component that calls the hook unmounts.
 */
function useCamera({ enabled = true }: { enabled?: boolean } = {}) {
  const [status, setStatus] = React.useState<CameraStatus>("loading")
  const [stream, setStream] = React.useState<MediaStream | null>(null)
  const [photo, setPhoto] = React.useState<{ blob: Blob; url: string } | null>(
    null
  )
  const [attempt, setAttempt] = React.useState(0)

  React.useEffect(() => {
    if (!enabled) return
    let opened: MediaStream | undefined
    let cancelled = false
    const start = async () => {
      try {
        // Undefined on insecure origins, which lands in the catch as "missing".
        const s = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user" },
          audio: false,
        })
        if (cancelled) return s.getTracks().forEach((t) => t.stop())
        opened = s
        setStream(s)
      } catch (e) {
        if (!cancelled)
          setStatus(
            e instanceof DOMException && e.name === "NotAllowedError"
              ? "denied"
              : "missing"
          )
      }
    }
    start()
    return () => {
      cancelled = true
      opened?.getTracks().forEach((t) => t.stop())
    }
  }, [attempt, enabled])

  React.useEffect(
    () => () => {
      if (photo) URL.revokeObjectURL(photo.url)
    },
    [photo]
  )

  return {
    status,
    stream,
    photo,
    /** The preview is running. */
    ready: () => setStatus("recording"),
    take: (blob: Blob) => {
      stream?.getTracks().forEach((t) => t.stop())
      setPhoto({ blob, url: URL.createObjectURL(blob) })
      setStatus("captured")
    },
    /** Retake, or try again after a problem. */
    restart: () => {
      setPhoto(null)
      setStatus("loading")
      setAttempt((n) => n + 1)
    },
  }
}

/**
 * "Take photo" from the attach menu: mirrored webcam
 * preview, shutter, then retake or send.
 */
function CameraCapture({
  className,
  state: camera,
  onSend,
  onClose,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** From `useCamera()`. */
  state: ReturnType<typeof useCamera>
  onSend: (photo: Blob) => void
  onClose: () => void
}) {
  const video = React.useRef<HTMLVideoElement>(null)
  const { status: state, stream, photo, restart } = camera

  React.useEffect(() => {
    if (video.current) video.current.srcObject = stream
  }, [stream])

  const capture = () => {
    const el = video.current
    if (!el) return
    const canvas = document.createElement("canvas")
    canvas.width = el.videoWidth
    canvas.height = el.videoHeight
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    // Same mirroring as the preview.
    ctx.translate(canvas.width, 0)
    ctx.scale(-1, 1)
    ctx.drawImage(el, 0, 0)
    canvas.toBlob((blob) => blob && camera.take(blob), "image/jpeg", 0.92)
  }

  const blocked = state === "denied" || state === "missing"
  return (
    <div
      role="group"
      aria-label="Take photo"
      data-slot="camera-capture"
      data-state={state}
      className={cn(
        "flex min-h-0 flex-col overflow-hidden bg-background",
        className
      )}
      {...props}
    >
      <header className="flex h-16 shrink-0 items-center gap-4 px-4">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Close"
          onClick={onClose}
        >
          <IcClose />
        </Button>
        <h2 className="flex-1 text-base font-medium">Take photo</h2>
        {state === "captured" && (
          <Button variant="ghost" size="sm" onClick={restart}>
            <IcUndo /> Retake
          </Button>
        )}
      </header>
      <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#0a0a0a]">
        <video
          ref={video}
          autoPlay
          muted
          playsInline
          onPlaying={camera.ready}
          className={cn(
            "size-full -scale-x-100 object-contain transition-opacity duration-300",
            state !== "recording" && "opacity-0"
          )}
        />
        {state === "loading" && (
          <Spinner
            size={50}
            aria-label="Starting camera"
            className="absolute text-white"
          />
        )}
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photo.url}
            alt="Captured photo"
            className="absolute inset-0 size-full object-contain animate-in duration-500 fade-in-0"
          />
        )}
        {blocked && (
          <div
            role="alert"
            className="absolute flex max-w-xs flex-col items-center gap-3 p-4 text-center text-white"
          >
            <CameraOff aria-hidden className="size-10" />
            <div className="text-base font-medium">
              {state === "denied" ? "Allow camera" : "Camera not found"}
            </div>
            <p className="text-sm text-white/70">
              {state === "denied"
                ? "To take photos, allow access to your camera in your browser's address bar."
                : "You can't take a photo because it looks like your computer doesn't have a camera. Try connecting one."}
            </p>
            <Button variant="media" size="sm" onClick={restart}>
              Try again
            </Button>
          </div>
        )}
      </div>
      <div className="relative flex h-20 shrink-0 items-center justify-center">
        {state === "recording" && (
          <Button
            size="icon-lg"
            aria-label="Take photo"
            onClick={capture}
            className="absolute -top-7 animate-in zoom-in-50"
          >
            <IcPhotoCamera />
          </Button>
        )}
        {state === "captured" && photo && (
          <Button
            size="icon-lg"
            aria-label="Send"
            onClick={() => onSend(photo.blob)}
          >
            <IcSendFilled className="rtl:-scale-x-100" />
          </Button>
        )}
      </div>
    </div>
  )
}

export { CameraCapture, useCamera }
