"use client"

import * as React from "react"
import { IcChat } from "@/registry/fastwa/icons/ic-chat"
import { IcMoreVert } from "@/registry/fastwa/icons/ic-more-vert"
import { IcSettings } from "@/registry/fastwa/icons/ic-settings"

import {
  CodeMatching,
  LinkDevicePhoneNumberCodeCells,
  LinkDeviceCard,
  LinkDeviceLink,
  LinkDeviceQrcode,
  LinkDeviceScreen,
  LinkDeviceInstructions,
  LinkDeviceTitle,
  LinkDevicePhoneNumberEntryScreen,
  LinkDeviceAutoLogoutToggle,
} from "@/registry/fastwa/ui/link-device"

const countries = [
  { code: "BR", name: "Brazil", dial: "55", flag: "🇧🇷" },
  { code: "PT", name: "Portugal", dial: "351", flag: "🇵🇹" },
  { code: "US", name: "United States", dial: "1", flag: "🇺🇸" },
]

/** Stand-in for a real QR code: draw yours with any QR library. */
function FakeQr() {
  const n = 25
  const finder = (x: number, y: number) =>
    [
      [0, 0],
      [n - 7, 0],
      [0, n - 7],
    ].some(([a, b]) => x >= a - 1 && x < a + 8 && y >= b - 1 && y < b + 8)
  return (
    <svg
      viewBox={`0 0 ${n} ${n}`}
      role="img"
      aria-label="Scan this QR code to link a device"
    >
      {Array.from({ length: n * n }, (_, i) => [i % n, Math.floor(i / n)]).map(
        ([x, y]) =>
          !finder(x, y) &&
          (x * 7 + y * 13 + x * y) % 5 < 2 && (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width=".92"
              height=".92"
              rx=".3"
            />
          )
      )}
      {[
        [0, 0],
        [n - 7, 0],
        [0, n - 7],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect
            x={x + 0.5}
            y={y + 0.5}
            width="6"
            height="6"
            rx="1.5"
            fill="none"
            stroke="currentColor"
          />
          <rect x={x + 2} y={y + 2} width="3" height="3" rx=".8" />
        </g>
      ))}
    </svg>
  )
}

export default function LinkDeviceDemo() {
  const [view, setView] = React.useState<"qr" | "phone" | "code" | "match">(
    "qr"
  )
  const [phone, setPhone] = React.useState("")
  const [expired, setExpired] = React.useState(false)
  const [waiting, setWaiting] = React.useState(false)
  const [country, setCountry] = React.useState(countries[0].code)
  const [number, setNumber] = React.useState("")
  const [error, setError] = React.useState("")
  return (
    <LinkDeviceScreen
      className="min-h-[640px] rounded-2xl"
      logo={
        <span className="flex items-center gap-2">
          <IcChat className="size-8" /> Fastwa
        </span>
      }
    >
      <LinkDeviceCard>
        {view === "qr" && (
          <>
            <div className="flex flex-col gap-8 md:flex-row md:justify-between">
              <div className="flex flex-col gap-6">
                <LinkDeviceTitle>Scan to log in</LinkDeviceTitle>
                <LinkDeviceInstructions
                  steps={[
                    <React.Fragment key="1">
                      Open <b>WhatsApp</b> on your phone
                    </React.Fragment>,
                    <React.Fragment key="2">
                      Tap <b>Menu</b> <IcMoreVert className="inline size-5" />{" "}
                      on Android or <b>Settings</b>{" "}
                      <IcSettings className="inline size-5" /> on iPhone
                    </React.Fragment>,
                    <React.Fragment key="3">
                      Tap <b>Linked devices</b>, then <b>Link a device</b>
                    </React.Fragment>,
                    "Scan the QR code to confirm",
                  ]}
                />
              </div>
              <LinkDeviceQrcode
                className="self-center"
                state={expired ? "expired" : "ready"}
                onReload={() => setExpired(false)}
              >
                <FakeQr />
              </LinkDeviceQrcode>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <LinkDeviceAutoLogoutToggle />
              <LinkDeviceLink onClick={() => setView("phone")}>
                Log in with phone number
              </LinkDeviceLink>
            </div>
          </>
        )}
        {view === "phone" && (
          <div className="flex flex-col items-center gap-5 text-center">
            <LinkDeviceTitle>Enter phone number</LinkDeviceTitle>
            <p>Select a country and enter your phone number.</p>
            <LinkDevicePhoneNumberEntryScreen
              className="text-start"
              countries={countries}
              country={country}
              onCountryChange={setCountry}
              number={number}
              onNumberChange={(n) => {
                setNumber(n)
                setError("")
              }}
              error={error}
              onInvalidNumber={() =>
                setError("A valid phone number is required.")
              }
              onSubmit={(p) => {
                setPhone(p.e164)
                setView("code")
              }}
            />
            <LinkDeviceLink onClick={() => setView("qr")}>
              Log in with QR code
            </LinkDeviceLink>
          </div>
        )}
        {view === "code" && (
          <div className="flex flex-col items-center gap-5 text-center">
            <LinkDeviceTitle>Enter code on phone</LinkDeviceTitle>
            <p>
              Linking WhatsApp account {phone} (
              <button
                type="button"
                className="cursor-pointer font-medium underline"
                onClick={() => setView("phone")}
              >
                edit
              </button>
              )
            </p>
            <LinkDevicePhoneNumberCodeCells
              code="K7TQ2M9X"
              expired={expired}
              onRenew={() => setExpired(false)}
            />
            <div className="flex gap-6">
              <LinkDeviceLink onClick={() => setExpired(true)}>
                Expire the code
              </LinkDeviceLink>
              <LinkDeviceLink onClick={() => setView("match")}>
                Compare codes
              </LinkDeviceLink>
            </div>
          </div>
        )}
        {view === "match" && (
          <CodeMatching
            code="482916"
            waiting={waiting}
            onConfirm={() => setWaiting(true)}
          />
        )}
      </LinkDeviceCard>
    </LinkDeviceScreen>
  )
}
