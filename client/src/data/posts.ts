import type { Post } from "../types";

export const initialPosts: Post[] = [
  {
    id: "small-rooms",
    title: "The internet still needs small rooms",
    excerpt:
      "Somewhere between the timeline and the algorithm, we lost the feeling of being in a room with people who just get it.",
    body:
      "Somewhere between the timeline and the algorithm, we lost the feeling of being in a room with people who just get it. A small room is not a growth strategy. It is a place to arrive without performing, to leave a thought unfinished, and to be understood anyway.",
    author: "Maya Chen",
    initials: "MC",
    time: "2 hours ago",
    category: "Culture",
    readTime: "4 min read",
    likes: 28,
    liked: false,
  },
  {
    id: "commonplace-book",
    title: "A case for keeping a commonplace book",
    excerpt:
      "A home for the half-formed ideas, overheard sentences, and details you are not quite ready to explain.",
    body:
      "A home for the half-formed ideas, overheard sentences, and details you are not quite ready to explain. Collecting is a kind of attention. Over time, the fragments start speaking to each other, and your notes become a map of what you notice.",
    author: "Theo Morgan",
    initials: "TM",
    time: "Yesterday",
    category: "Ideas",
    readTime: "6 min read",
    likes: 41,
    liked: false,
  },
  {
    id: "useful-interfaces",
    title: "Designing for the useful pause",
    excerpt:
      "What if the best interface decision was simply giving someone a little more room to think?",
    body:
      "What if the best interface decision was simply giving someone a little more room to think? The useful pause is not friction for its own sake. It is an invitation to notice what you are doing before the next thing asks for your attention.",
    author: "Jules Park",
    initials: "JP",
    time: "2 days ago",
    category: "Design",
    readTime: "5 min read",
    likes: 16,
    liked: false,
  },
  {
    id: "walking-without-route",
    title: "Walking without a route",
    excerpt:
      "A small argument for taking the long way home and letting the city make the first suggestion.",
    body:
      "A small argument for taking the long way home and letting the city make the first suggestion. When there is nowhere you need to be, a familiar street can turn into a question. Take the next left just because it is there.",
    author: "Alex Rivera",
    initials: "AR",
    time: "4 days ago",
    category: "Life",
    readTime: "3 min read",
    likes: 12,
    liked: false,
  },
];
