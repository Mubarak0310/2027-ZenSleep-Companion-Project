const TypingIndicator = () => {
  return (
    <div className="flex items-center gap-1 px-4 py-3">
      <div className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-primary/60 typing-dot" />
        <span className="w-2 h-2 rounded-full bg-primary/60 typing-dot typing-dot-delay-1" />
        <span className="w-2 h-2 rounded-full bg-primary/60 typing-dot typing-dot-delay-2" />
      </div>
      <span className="ml-2 text-sm text-muted-foreground">Lumina is thinking...</span>
    </div>
  );
};

export default TypingIndicator;
