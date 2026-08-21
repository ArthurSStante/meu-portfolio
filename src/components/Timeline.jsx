const Timeline = ({ items }) => {
  return (
    <div className="relative pl-8">
      <div className="absolute left-2 top-2 bottom-2 w-px bg-zinc-200 dark:bg-zinc-700"></div>

      <div className="space-y-8">
        {items.map((item, index) => (
          <div key={index} className="relative">
            <div className="absolute -left-6 top-1.5 w-3 h-3 rounded-full bg-cyan-500 ring-4 ring-white dark:ring-zinc-950"></div>

            <span className="text-xs font-medium text-cyan-600 dark:text-cyan-400">
              {item.year}
            </span>
            <h3 className="font-heading font-semibold text-zinc-900 dark:text-white mt-1">
              {item.title}
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;