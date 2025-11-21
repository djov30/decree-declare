export type Verse = { ref: string; text: string; themes: string[] }

export const VERSES: Verse[] = [
  { ref: "1 Peter 2:9", text: "But ye are a chosen generation, a royal priesthood, an holy nation, a peculiar people...", themes: ["identity"] },
  { ref: "Ephesians 2:10", text: "For we are his workmanship, created in Christ Jesus unto good works...", themes: ["identity", "purpose"] },
  { ref: "2 Corinthians 5:17", text: "Therefore if any man be in Christ, he is a new creature...", themes: ["identity", "new"] },
  { ref: "Joshua 1:9", text: "Have not I commanded thee? Be strong and of a good courage...", themes: ["courage", "action"] },
  { ref: "Proverbs 16:3", text: "Commit thy works unto the LORD, and thy thoughts shall be established.", themes: ["action", "work"] },
  { ref: "Psalm 37:5", text: "Commit thy way unto the LORD; trust also in him; and he shall bring it to pass.", themes: ["trust", "action"] },
  { ref: "Job 22:28", text: "Thou shalt also decree a thing, and it shall be established unto thee...", themes: ["decree", "authority"] },
  { ref: "Luke 10:19", text: "Behold, I give unto you power to tread on serpents and scorpions...", themes: ["authority"] },
  { ref: "Psalm 118:17", text: "I shall not die, but live, and declare the works of the LORD.", themes: ["declare", "life"] },
  { ref: "Romans 8:28", text: "And we know that all things work together for good to them that love God...", themes: ["declare", "assurance"] },
  { ref: "Isaiah 54:17", text: "No weapon that is formed against thee shall prosper...", themes: ["protection", "authority"] },
  { ref: "Psalm 23:1", text: "The LORD is my shepherd; I shall not want.", themes: ["provision", "identity"] },
]

export function suggestVerseByBuckets(bucket: "iam"|"iwill"|"decree"|"declare") {
  const themeMap = {
    iam: ["identity", "purpose", "new", "provision"],
    iwill: ["action", "work", "trust", "courage"],
    decree: ["decree", "authority", "protection"],
    declare: ["declare", "assurance", "life"],
  } as const
  const themes = (themeMap as any)[bucket] as string[]
  const pool = VERSES.filter(v => v.themes.some(t => themes.includes(t)))
  return pool[Math.floor(Math.random() * pool.length)]
}
