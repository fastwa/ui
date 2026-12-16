import {
  Emoji,
  EmojiSpriteProvider,
  EmojiText,
} from "@/registry/fastwa/ui/emoji"

export default function EmojiDemo() {
  return (
    <EmojiSpriteProvider>
      <div className="flex flex-col items-center gap-6">
        <div className="flex items-center gap-3">
          {["😀", "🚀", "❤️", "👍🏽", "🏳️‍🌈", "🇧🇷", "🧑‍💻", "🐦‍🔥"].map((e) => (
            <Emoji key={e} emoji={e} size={40} />
          ))}
        </div>
        <p className="text-base">
          <EmojiText size={20}>
            Good morning! ☀️ Let&apos;s grab a coffee ☕ and review the deploy
            🚀
          </EmojiText>
        </p>
      </div>
    </EmojiSpriteProvider>
  )
}
