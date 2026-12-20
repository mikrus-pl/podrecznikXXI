import { plural } from "@podrecznik/shared";
import type { Topic, Step } from "./lesson";

export function stepUrl(topic: Topic, step: Step) {
  const base = `/tematy/${topic.id}`;
  return step === topic.chapters[0].steps[0] ? base : `${base}/${step.id}`;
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
    if (matches(`${topic.title} ${topic.field}`)) {
      hits.push({ title: topic.title, context: topic.field, href: stepUrl(topic, topic.chapters[0].steps[0]) });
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
