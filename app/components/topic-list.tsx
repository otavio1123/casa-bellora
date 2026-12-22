interface TopicListProps {
  topics: readonly { title: string; text: string }[];
  className?: string;
}

export function TopicList({ topics, className = "" }: TopicListProps) {
  return (
    <ul className={`grid gap-8 ${className}`}>
      {topics.map((topic) => (
        <li key={topic.title} className="border-t border-line pt-5">
          <h3 className="font-display text-subheading text-olive-900">{topic.title}</h3>
          <p className="mt-2 max-w-[45ch] leading-7">{topic.text}</p>
        </li>
      ))}
    </ul>
  );
}
