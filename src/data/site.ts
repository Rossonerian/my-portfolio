import type { SiteConfig } from "./types";

export const siteConfig = {
  title: "Hardhik Bhatia — Software Engineer",
  description:
    "Portfolio of Hardhik Bhatia (Rossonerian) — Software Engineer in Bengaluru building AI systems, developer tools, full-stack backends, and native macOS and Android apps.",
  url: "https://my-portfolio-navy-nu-27.vercel.app",
  quotes: [
    {
      text: "Simplicity is prerequisite for reliability.",
      author: "Edsger W. Dijkstra",
    },
    {
      text: "Premature optimization is the root of all evil.",
      author: "Donald E. Knuth",
    },
    {
      text: "Adding manpower to a late software project makes it later.",
      author: "Fred Brooks",
    },
    {
      text: "Simplicity does not precede complexity, but follows it.",
      author: "Alan J. Perlis",
    },
    {
      text: "Data dominates. If you've chosen the right data structures and organized things well, the algorithms will almost always be self-evident.",
      author: "Rob Pike",
    },
    {
      text: "There are two ways of constructing a software design: one way is to make it so simple that there are obviously no deficiencies, and the other way is to make it so complicated that there are no obvious deficiencies.",
      author: "C. A. R. Hoare",
    },
    {
      text: "Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.",
      author: "Brian W. Kernighan",
    },
    {
      text: "A distributed system is one in which the failure of a computer you didn't even know existed can render your own computer unusable.",
      author: "Leslie Lamport",
    },
    {
      text: "When in doubt, use brute force.",
      author: "Ken Thompson",
    },
    {
      text: "Handle normal and worst cases separately.",
      author: "Butler W. Lampson",
    },
    {
      text: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
      author: "Martin Fowler",
    },
    {
      text: "Programmers know the benefits of everything and the tradeoffs of nothing.",
      author: "Rich Hickey",
    },
    {
      text: "If you aren't sure which way to do something, do it both ways and see which works better.",
      author: "John Carmack",
    },
    {
      text: "All problems in computer science can be solved by another level of indirection.",
      author: "David Wheeler",
    },
    {
      text: "A language that doesn't affect the way you think about programming is not worth knowing.",
      author: "Alan J. Perlis",
    },
    {
      text: "Beware of bugs in the above code; I have only proved it correct, not tried it.",
      author: "Donald E. Knuth",
    },
  ],
} as const satisfies SiteConfig;
