interface ResumeViewProps {
  title: string;
  content: string;
  isOptimized?: boolean;
}

export default function ResumeView({ title, content, isOptimized }: ResumeViewProps) {
  // Simple highlighter for demo purposes. 
  // In a real app, this would use a diffing library or parsed tokens.
  const processContent = (text: string) => {
    if (!isOptimized) return text;
    
    // Quick mock highlighting of keywords
    const keywords = ['React', 'TypeScript', 'scalable', 'team', 'maintainable code'];
    let processed = text;
    keywords.forEach(keyword => {
      processed = processed.replace(new RegExp(keyword, 'gi'), (match) => `<span class="bg-berry-red/10 text-berry-red font-bold px-1 rounded">${match}</span>`);
    });
    return processed;
  };

  return (
    <div className={`h-full flex flex-col rounded-xl overflow-hidden shadow-sm border ${isOptimized ? 'border-berry-red/30 bg-white' : 'border-warm-gray/20 bg-white/70'}`}>
      <div className={`p-4 border-b ${isOptimized ? 'bg-berry-red text-white' : 'bg-warm-gray/20 text-deep-blue'} font-bold flex justify-between items-center`}>
        <h3>{title}</h3>
        {isOptimized && <span className="text-xs bg-white text-berry-red px-2 py-0.5 rounded-full shadow-sm">AI Enhanced</span>}
      </div>
      
      <div className="flex-grow p-6 overflow-y-auto font-mono text-sm leading-relaxed text-deep-blue/80">
        {isOptimized ? (
          <div dangerouslySetInnerHTML={{ __html: processContent(content) }} />
        ) : (
          <div className="whitespace-pre-line">{content}</div>
        )}
      </div>
    </div>
  );
}
