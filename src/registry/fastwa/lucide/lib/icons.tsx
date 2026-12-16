import * as React from "react"
import {
  Bookmark,
  MessageSquare,
  Mic,
  Pause,
  Phone,
  Play,
  SendHorizontal,
  Star,
  UserRound,
  Users,
  UsersRound,
  Video,
  type LucideIcon,
  type LucideProps,
} from "lucide-react"

/**
 * The icons of the components, drawn by Lucide. It exports the same names as
 * `@fastwa/icons`, so it takes its place in `lib/icons.tsx`.
 */
export type IconProps = LucideProps

export {
  UserRoundX as IcAccountCircleOff,
  Plus as IcAdd,
  CirclePlus as IcAddCircle,
  Sparkles as IcAi,
  AtSign as IcAlternateEmail,
  Archive as IcArchive,
  ArrowLeft as IcArrowBack,
  ArrowRight as IcArrowForward,
  Paperclip as IcAttachFile,
  Ban as IcBlock,
  Droplet as IcBlurOn,
  Bookmark as IcBookmark,
  CalendarDays as IcCalendarMonth,
  CalendarDays as IcCalendarMonthFilled,
  Phone as IcCall,
  PhoneOff as IcCallEndFilled,
  Megaphone as IcCampaignMegaphone,
  CircleX as IcCancel,
  Radio as IcChannels,
  MessageSquareText as IcChat,
  MessageSquareLock as IcChatlockOutline,
  Check as IcCheck,
  SquareCheck as IcCheckBox,
  CircleCheck as IcCheckCircleFilled,
  ChevronDown as IcChevronDown,
  ChevronLeft as IcChevronLeft,
  ChevronRight as IcChevronRight,
  Circle as IcCircle,
  X as IcClose,
  UsersRound as IcCommunities,
  Copy as IcContentCopy,
  Crop as IcCropRotate,
  Square as IcCropSquare,
  Calendar as IcEvent,
  Trash2 as IcDelete,
  CheckCheck as IcDelivered,
  FileText as IcDescription,
  FileText as IcDescriptionFilled,
  MonitorSmartphone as IcDevices,
  Grip as IcDialpad,
  Car as IcDirectionsCar,
  Timer as IcDisappearingMessages,
  CircleMinus as IcDoNotDisturbOn,
  Download as IcDownload,
  Equal as IcDragHandle,
  Pencil as IcEdit,
  Coffee as IcEmojiFoodBeverage,
  PawPrint as IcEmojiNature,
  Lightbulb as IcEmojiObjects,
  Hash as IcEmojiSymbols,
  Timer as IcEphemeral,
  CircleAlert as IcError,
  ChevronUp as IcExpandLess,
  ChevronDown as IcExpandMore,
  FastForward as IcFastForward,
  Heart as IcFavorite,
  Images as IcFilter,
  Images as IcFilterFilled,
  ListFilter as IcFilterList,
  Flag as IcFlag,
  TextAlignCenter as IcFormatAlignCenter,
  TextAlignStart as IcFormatAlignLeft,
  TextAlignEnd as IcFormatAlignRight,
  Highlighter as IcFormatInkHighlighter,
  List as IcFormatListBulleted,
  Strikethrough as IcFormatStrikethrough,
  Underline as IcFormatUnderlined,
  Maximize as IcFullscreen,
  Minimize as IcFullscreenExit,
  Star as IcGrade,
  Users as IcGroup,
  Headphones as IcHeadphonesFilled,
  CircleQuestionMark as IcHelp,
  History as IcHistory,
  Image as IcImage,
  Info as IcInfo,
  KeyRound as IcKey,
  Keyboard as IcKeyboard,
  Tag as IcLabel,
  Globe as IcLanguage,
  Link as IcLink,
  MapPin as IcLocationOn,
  Lock as IcLock,
  Lock as IcLockFilled,
  LogOut as IcLogout,
  CaseSensitive as IcMatchCase,
  Mic as IcMic,
  Smile as IcMood,
  SmilePlus as IcMoodAdd,
  EllipsisVertical as IcMoreVert,
  Music as IcMusicNote,
  MessageSquarePlus as IcNewChat,
  ArrowUpRight as IcNorthEast,
  Bell as IcNotifications,
  BellOff as IcNotificationsOff,
  ExternalLink as IcOpenInNew,
  Palette as IcPalette,
  UserRound as IcPerson,
  UserRoundPlus as IcPersonAdd,
  PhoneOutgoing as IcPhoneCallMadeFilled,
  PhoneIncoming as IcPhoneCallbackFilled,
  Camera as IcPhotoCamera,
  Camera as IcPhotoCameraFilled,
  Grid3x3 as IcPixelate,
  ChartNoAxesColumn as IcPoll,
  ShieldAlert as IcPrivacyTip,
  Pin as IcPushPin,
  CheckCheck as IcRead,
  Redo2 as IcRedo,
  RefreshCw as IcRefresh,
  Minus as IcRemove,
  Reply as IcReply,
  RotateCcwSquare as IcRotate90DegreesCcw,
  RotateCwSquare as IcRotate90DegreesCw,
  Clock as IcSchedule,
  Search as IcSearch,
  Settings as IcSettings,
  Share2 as IcShare,
  ShieldUser as IcShieldPerson,
  ShieldCheck as IcShieldVerified,
  ShoppingCart as IcShoppingCart,
  Volleyball as IcSportsBasketball,
  CircleDashed as IcStatus,
  Clock as IcStatusPending,
  Sticker as IcSticker,
  ImagePlus as IcStickerPlusCreateFilled,
  Sticker as IcStickerSmiley,
  Store as IcStore,
  UsersRound as IcSwitchAccount,
  ThumbsDown as IcThumbDown,
  ThumbsUp as IcThumbUp,
  Trophy as IcTrophyFilled,
  SlidersHorizontal as IcTune,
  Undo2 as IcUndo,
  Upload as IcUpload,
  BadgeCheck as IcVerifiedFilled,
  Video as IcVideocam,
  EyeOff as IcVisibilityOff,
  VolumeX as IcVolumeOff,
  Volume2 as IcVolumeUp,
  WandSparkles as IcWand,
  TriangleAlert as IcWarning,
  ZoomIn as IcZoomIn,
  ZoomOut as IcZoomOut,
} from "lucide-react"

/** Lucide only has outlines: these are the same drawings, filled. */
function filled(Icon: LucideIcon) {
  function Filled(props: LucideProps) {
    return <Icon fill="currentColor" {...props} />
  }
  Filled.displayName = `${Icon.displayName}Filled`
  return Filled
}

export const IcBookmarkFilled = /* @__PURE__ */ filled(Bookmark)
export const IcCallFilled = /* @__PURE__ */ filled(Phone)
export const IcChatFilled = /* @__PURE__ */ filled(MessageSquare)
export const IcCommunitiesFilled = /* @__PURE__ */ filled(UsersRound)
export const IcGradeFilled = /* @__PURE__ */ filled(Star)
export const IcGroupFilled = /* @__PURE__ */ filled(Users)
export const IcKeyboardVoiceFilled = /* @__PURE__ */ filled(Mic)
export const IcMicFilled = /* @__PURE__ */ filled(Mic)
export const IcPauseFilled = /* @__PURE__ */ filled(Pause)
export const IcPersonFilled = /* @__PURE__ */ filled(UserRound)
export const IcPlayArrowFilled = /* @__PURE__ */ filled(Play)
export const IcSendFilled = /* @__PURE__ */ filled(SendHorizontal)
export const IcVideocamFilled = /* @__PURE__ */ filled(Video)

/** WhatsApp's own ideas, with no Lucide drawing. */
type IconNode =
  string | [tag: string, props: Record<string, unknown>, children?: IconNode[]]

const render = (node: IconNode, key: number): React.ReactNode =>
  typeof node === "string"
    ? node
    : React.createElement(
        node[0],
        { key, ...node[1] },
        ...(node[2] ?? []).map(render)
      )

function createIcon(
  name: string,
  viewBox: string,
  body: string | IconNode[]
) {
  const content =
    typeof body === "string" ? <path d={body} /> : body.map(render)
  function Icon(props: IconProps) {
    return (
      <svg
        data-icon={name}
        viewBox={viewBox}
        width={24}
        height={24}
        fill="currentColor"
        aria-hidden={props["aria-label"] ? undefined : true}
        role={props["aria-label"] ? "img" : undefined}
        {...props}
      >
        {content}
      </svg>
    )
  }
  Icon.displayName = name
  return Icon
}

export const IcGif = /* @__PURE__ */ createIcon("ic-gif", "0 0 24 24", "M4 17c-.55 0-1.02-.2-1.41-.59-.4-.39-.59-.86-.59-1.41V9c0-.55.2-1.02.59-1.41C2.98 7.19 3.45 7 4 7h5c.28 0 .52.1.71.29.2.19.29.43.29.71 0 .28-.1.52-.29.71A.94.94 0 0 1 9 9H4v6h4v-2H7a.97.97 0 0 1-.71-.29A.97.97 0 0 1 6 12c0-.28.1-.52.29-.71.19-.2.43-.29.71-.29h2c.28 0 .52.1.71.29.2.19.29.43.29.71v3c0 .55-.2 1.02-.59 1.41-.39.4-.86.59-1.41.59H4Zm8-1V8c0-.28.1-.52.29-.71.19-.2.43-.29.71-.29.28 0 .52.1.71.29.2.19.29.43.29.71v8c0 .28-.1.52-.29.71A.94.94 0 0 1 13 17a.97.97 0 0 1-.71-.29A.97.97 0 0 1 12 16Zm4 0V8c0-.28.1-.52.29-.71.19-.2.43-.29.71-.29h5c.28 0 .52.1.71.29.2.19.29.43.29.71 0 .28-.1.52-.29.71A.94.94 0 0 1 22 9h-4v2h3c.28 0 .52.1.71.29.2.19.29.43.29.71 0 .28-.1.52-.29.71A.94.94 0 0 1 21 13h-3v3c0 .28-.1.52-.29.71A.94.94 0 0 1 17 17a.97.97 0 0 1-.71-.29A.97.97 0 0 1 16 16Z")
export const IcHdCheckFilled = /* @__PURE__ */ createIcon("ic-hd-check-filled", "0 0 24 24", [["path",{"d":"M14.25 13.5v-3h1c.69 0 1.25.56 1.25 1.25v.5c0 .69-.56 1.25-1.25 1.25h-1Z"}],["path",{"fillRule":"evenodd","d":"M4 20c-.55 0-1.02-.2-1.41-.59-.4-.39-.59-.86-.59-1.41V6c0-.55.2-1.02.59-1.41C2.98 4.19 3.45 4 4 4h16c.55 0 1.02.2 1.41.59.4.39.59.86.59 1.41v8.08A6 6 0 0 0 15 20H4Zm3.5-7h2v1.25a.73.73 0 0 0 .75.75.73.73 0 0 0 .75-.75v-4.5a.73.73 0 0 0-.75-.75.73.73 0 0 0-.75.75v1.75h-2V9.75A.73.73 0 0 0 6.75 9a.73.73 0 0 0-.75.75v4.5a.73.73 0 0 0 .75.75.73.73 0 0 0 .75-.75V13Zm6.25-4a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h1.5A2.75 2.75 0 0 0 18 12.25v-.5A2.75 2.75 0 0 0 15.25 9h-1.5Z","clipRule":"evenodd"}],["path",{"d":"m22.23 16.3-2.83 2.82-.7-.7a.97.97 0 0 0-.71-.3c-.28 0-.51.1-.71.3a1 1 0 0 0-.28.72c0 .27.1.5.27.68l1.43 1.43a.96.96 0 0 0 1.4 0l3.55-3.52c.2-.2.3-.44.3-.72 0-.27-.1-.51-.3-.71a.97.97 0 0 0-.71-.3c-.28 0-.52.1-.71.3Z"}]])
export const IcHdSettings = /* @__PURE__ */ createIcon("ic-hd-settings", "0 0 24 24", [["path",{"d":"M4 20c-.55 0-1.02-.2-1.41-.59-.4-.39-.59-.86-.59-1.41V6c0-.55.2-1.02.59-1.41C2.98 4.19 3.45 4 4 4h16c.55 0 1.02.2 1.41.59.4.39.59.86.59 1.41v7h-2V6H4v12h11v2H4Z"}],["path",{"d":"M7.5 13h2v1.25a.73.73 0 0 0 .75.75.73.73 0 0 0 .75-.75v-4.5a.73.73 0 0 0-.75-.75.73.73 0 0 0-.75.75v1.75h-2V9.75A.73.73 0 0 0 6.75 9a.73.73 0 0 0-.75.75v4.5a.73.73 0 0 0 .75.75.73.73 0 0 0 .75-.75V13Z"}],["path",{"fillRule":"evenodd","d":"M13.75 9a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h1.5A2.75 2.75 0 0 0 18 12.25v-.5A2.75 2.75 0 0 0 15.25 9h-1.5Zm.5 4.5v-3h1c.69 0 1.25.56 1.25 1.25v.5c0 .69-.56 1.25-1.25 1.25h-1Zm4.88 7.8a5.7 5.7 0 0 1-.88-.48l-.58.18a.8.8 0 0 1-.9-.34l-.16-.28a.78.78 0 0 1-.1-.52.7.7 0 0 1 .26-.46l.44-.38a3.16 3.16 0 0 1 0-1.04l-.44-.38a.7.7 0 0 1-.26-.45.76.76 0 0 1 .1-.51l.18-.3a.8.8 0 0 1 .38-.32.72.72 0 0 1 .5-.02l.58.18a3.48 3.48 0 0 1 .88-.48l.12-.58a.77.77 0 0 1 .76-.62h.32c.19 0 .35.06.49.18s.23.27.27.46l.12.56a5.7 5.7 0 0 1 .88.48l.58-.18a.8.8 0 0 1 .9.34l.16.28c.1.16.13.33.1.52a.7.7 0 0 1-.26.46l-.44.38a3.16 3.16 0 0 1 0 1.04l.44.38a.7.7 0 0 1 .26.45c.03.18 0 .35-.1.51l-.18.3a.8.8 0 0 1-.38.32.72.72 0 0 1-.5.02l-.58-.18a3.48 3.48 0 0 1-.88.48l-.12.58a.77.77 0 0 1-.76.62H20a.73.73 0 0 1-.5-.18.81.81 0 0 1-.26-.46l-.12-.56Zm1.04-1.2c.44 0 .82-.16 1.13-.47.31-.31.47-.69.47-1.13 0-.44-.16-.82-.47-1.13a1.54 1.54 0 0 0-1.13-.47c-.44 0-.82.16-1.13.47-.31.31-.47.69-.47 1.13 0 .44.16.82.47 1.13.31.31.69.47 1.13.47Z","clipRule":"evenodd"}]])
export const IcLabelOff = /* @__PURE__ */ createIcon("ic-label-off", "0 0 24 24", "M18.45 15.6 17 14.15 18.55 12 15 7H9.85l-2-2H15a1.95 1.95 0 0 1 1.65.85l3.53 5a1.94 1.94 0 0 1 0 2.3l-1.73 2.45ZM5 19c-.55 0-1.02-.2-1.41-.59-.4-.39-.59-.86-.59-1.41V7a1.87 1.87 0 0 1 .25-.95L2.1 4.9a.95.95 0 0 1-.28-.7.95.95 0 0 1 .97-.98c.3 0 .53.1.71.28l17 17c.18.18.27.42.27.7 0 .28-.09.52-.27.7a.95.95 0 0 1-.7.28.95.95 0 0 1-.7-.28l-3.15-3.15A1.87 1.87 0 0 1 15 19H5Zm9.2-2L5 7.8V17h9.2Z")
export const IcPenSize2 = /* @__PURE__ */ createIcon("ic-pen-size-2", "0 0 24 24", "M5.3 18.7a1 1 0 0 1-.27-.7q0-.43.27-.7l12-12a1 1 0 0 1 .69-.3q.4 0 .71.3.27.27.28.7 0 .42-.28.7l-12 12a1 1 0 0 1-.7.28 1 1 0 0 1-.7-.28")
export const IcPersonReply = /* @__PURE__ */ createIcon("ic-person-reply", "0 0 24 24", [["path",{"fillRule":"evenodd","d":"M10 12q-1.65 0-2.83-1.18T6 8t1.18-2.83T10 4t2.83 1.18T14 8t-1.18 2.83T10 12m-8 6v-.8q0-.85.44-1.56.44-.72 1.16-1.09a14.8 14.8 0 0 1 3.15-1.16 13.8 13.8 0 0 1 4.92-.29l-1.79 1.79-.1.11q-1.3.03-2.55.34-1.38.34-2.73 1.01a.97.97 0 0 0-.5.85v.8h5.17c.15.42.4.8.71 1.11l.89.89H4q-.82 0-1.41-.59A1.93 1.93 0 0 1 2 18m8-8q.82 0 1.41-.59Q12 8.83 12 8q0-.82-.59-1.41A1.93 1.93 0 0 0 10 6q-.82 0-1.41.59A1.93 1.93 0 0 0 8 8q0 .82.59 1.41T10 10m5.6 6h-1.16l1.88-1.88q.3-.3.3-.7 0-.42-.3-.72t-.71-.3-.71.3l-3.6 3.6q-.3.3-.3.7t.3.7l3.6 3.6q.27.28.68.29a.93.93 0 0 0 .72-.29q.3-.3.3-.71a.93.93 0 0 0-.28-.72L14.44 18H18a3 3 0 0 1 3 3 1 1 0 1 0 2 0 5 5 0 0 0-5-5z","clipRule":"evenodd"}]])
export const IcViewOnce = /* @__PURE__ */ createIcon("ic-view-once", "0 0 24 24", [["path",{"d":"M12 2a10 10 0 1 0 .16 20 1.11 1.11 0 1 0-.03-2.22A7.8 7.8 0 0 1 4.23 12a7.78 7.78 0 0 1 7.9-7.78A1.11 1.11 0 1 0 12.16 2H12Zm4.86 1.26a1.11 1.11 0 1 0-1.08 1.94l.22.13a1.11 1.11 0 1 0 1.14-1.9l-.28-.17Zm2.19 3.22a1.11 1.11 0 0 1 1.53.38l.16.28a1.11 1.11 0 0 1-1.94 1.08 7.86 7.86 0 0 0-.13-.22c-.31-.52-.14-1.2.38-1.52ZM22 11.84a1.11 1.11 0 1 0-2.22.03 7.8 7.8 0 0 1 0 .26 1.11 1.11 0 0 0 2.22.03 9.93 9.93 0 0 0 0-.32Zm-1.69 3.51c.54.3.73.97.43 1.5l-.16.3a1.11 1.11 0 1 1-1.9-1.15l.12-.22c.3-.54.98-.73 1.51-.43Zm-3.17 5.23a1.11 1.11 0 1 0-1.14-1.9l-.22.12a1.11 1.11 0 0 0 1.08 1.94l.28-.16Z"}],["path",{"d":"M12 10.13v4.68a.91.91 0 0 0 .94.94.91.91 0 0 0 .94-.94V9.2a.91.91 0 0 0-.94-.94h-1.88a.91.91 0 0 0-.94.94.91.91 0 0 0 .94.94H12Z"}]])
export const IcViewOnceFilled = /* @__PURE__ */ createIcon("ic-view-once-filled", "0 0 24 24", [["path",{"fillRule":"evenodd","d":"M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm-.94 6.25a.91.91 0 0 0-.94.94.91.91 0 0 0 .94.94H12v4.68a.91.91 0 0 0 .94.94.91.91 0 0 0 .94-.94V9.2a.91.91 0 0 0-.94-.94h-1.88Z","clipRule":"evenodd"}]])
