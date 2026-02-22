interface ResultsSectionProps {
  title: string;
  icon: string;
  items: string[];
  bgColor: string;
  borderColor: string;
  fullWidth?: boolean;
}

export default function ResultsSection({
  title,
  icon,
  items,
  bgColor,
  borderColor,
  fullWidth,
}: ResultsSectionProps) {
  return (
    <div className={`${bgColor} border ${borderColor} rounded-lg p-4`}>
      <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
        <span>{icon}</span>
        {title}
      </h3>
      <ul className="space-y-2">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
            <span className="text-purple-600 font-bold mt-0.5">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
