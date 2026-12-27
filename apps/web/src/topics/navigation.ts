import { plural } from "@podrecznik/shared";
import type { Topic, Step } from "./lesson";

export function topicUrl(topic: Topic) {
  return `/tematy/${topic.id}`;
}

export function stepUrl(topic: Topic, step: Step) {
  return `${topicUrl(topic)}/${step.id}`;
}

export function chapterNumber(index: number) {
  return String(index + 1).padStart(2, "0");
}

export function topicSize(topic: Topic) {
  const chapters = topic.chapters.length;
  const steps = topic.chapters.reduce((n, chapter) => n + chapter.steps.length, 0);
  return `${chapters} ${plural(chapters, "rozdział", "rozdziały", "rozdziałów")} / ${steps} ${plural(steps, "krok", "kroki", "kroków")}`;
}

function normalize(value: string) {
  return value.trim().toLocaleLowerCase("pl").normalize("NFD").replace(/\p{M}/gu, "").replaceAll("ł", "l");
}

export function findTopics(topics: Topic[], query: string) {
  const terms = normalize(query).split(/\s+/);
  const matches = (s: string) => {
    const text = normalize(s);
    return terms.every(term => text.includes(term));
  };
  return topics.flatMap(topic => {
    const hits = [];
    if (matches(`${topic.title} ${topic.field} wprowadzenie ${topic.introduction.title}`)) {
      hits.push({ title: topic.title, context: topic.field, href: topicUrl(topic) });
    }
    if (!query.trim()) return hits;
    for (const chapter of topic.chapters) {
      if (matches(chapter.title)) {
        hits.push({ title: chapter.title, context: topic.title, href: stepUrl(topic, chapter.steps[0]) });
      }
      for (const step of chapter.steps) {
        if (matches(`${step.title} ${step.id.replaceAll("-", " ")} ${step.keywords?.join(" ") ?? ""}`)) {
          hits.push({ title: step.title, context: `${topic.title} · ${chapter.title}`, href: stepUrl(topic, step) });
        }
      }
    }
    return hits;
  });
}
