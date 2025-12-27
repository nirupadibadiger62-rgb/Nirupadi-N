import React from 'react';

interface MarkdownProps {
  content: string;
}

const Markdown: React.FC<MarkdownProps> = ({ content }) => {
  // Simple parser to handle basic markdown structure without heavy libraries
  const renderContent = () => {
    if (!content) return null;

    const lines = content.split('\n');
    const elements: React.ReactNode[] = [];
    let inList = false;

    lines.forEach((line, index) => {
      // Headers
      if (line.startsWith('### ')) {
        elements.push(<h3 key={index} className="text-lg font-bold mt-4 mb-2 text-gray-700">{line.replace('### ', '')}</h3>);
      } else if (line.startsWith('## ')) {
        elements.push(<h2 key={index} className="text-xl font-bold mt-6 mb-3 text-gray-800 border-b pb-1">{line.replace('## ', '')}</h2>);
      } else if (line.startsWith('# ')) {
        elements.push(<h1 key={index} className="text-2xl font-bold mt-6 mb-4 text-primary">{line.replace('# ', '')}</h1>);
      } 
      // List items
      else if (line.trim().startsWith('* ') || line.trim().startsWith('- ')) {
        const text = line.trim().substring(2);
        // Handle bolding within list items
        const parts = text.split(/(\*\*.*?\*\*)/g);
        const children = parts.map((part, i) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={i}>{part.slice(2, -2)}</strong>;
          }
          return part;
        });

        elements.push(
          <li key={index} className="ml-4 mb-1 list-disc text-gray-700 pl-1">
            {children}
          </li>
        );
        inList = true;
      } 
      // Standard paragraphs
      else if (line.trim() !== '') {
        // Close list if we were in one (visual separation logic handled by margin)
        inList = false;
        
        // Handle bolding
        const parts = line.split(/(\*\*.*?\*\*)/g);
        const children = parts.map((part, i) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={i} className="text-gray-900">{part.slice(2, -2)}</strong>;
          }
          return part;
        });

        elements.push(<p key={index} className="mb-3 text-gray-600 leading-relaxed">{children}</p>);
      }
    });

    return elements;
  };

  return <div className="markdown-content">{renderContent()}</div>;
};

export default Markdown;