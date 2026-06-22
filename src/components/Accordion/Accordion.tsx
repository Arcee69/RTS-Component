import  { useState, useRef } from 'react';

interface AccordionProps {
  question: string | React.ReactNode;
  answer: string | React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
  headerClassName?: string;
  contentClassName?: string;
  iconOpen?: React.ReactNode;
  iconClosed?: React.ReactNode;
  onToggle?: (isOpen: boolean) => void;
}

export const Accordion = ({
  question,
  answer,
  defaultOpen = false,
  className = '',
  headerClassName = '',
  contentClassName = '',
  iconOpen,
  iconClosed,
  onToggle,
}: AccordionProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(defaultOpen);
  const contentRef = useRef<HTMLDivElement>(null);

  const toggleAccordion = () => {
    const newState = !isOpen;
    setIsOpen(newState);
    onToggle?.(newState);
  };

  // Default arrow icons if none provided
  const defaultIconOpen = (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 15L12 9L6 15" stroke="#09051480" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );

  const defaultIconClosed = (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 9L12 15L18 9" stroke="#09051480" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );

  return (
    <div 
      className={`bg-PURPLE-200 z-20 drop-shadow-[#0201131A] shadow cursor-pointer rounded-2xl px-6 py-4 ${className}`}
      onClick={toggleAccordion}
      role="region"
      aria-expanded={isOpen}
    >
      <button
        className={`flex items-center justify-between w-full text-left ${headerClassName}`}
        aria-expanded={isOpen}
        aria-controls="accordion-content"
      >
        <div className="flex-1 pr-4">
          {typeof question === 'string' ? (
            <p className="font-sans font-semibold text-base leading-6 tracking-[-0.5%]">
              {question}
            </p>
          ) : (
            question
          )}
        </div>
        <div className="shrink-0 cursor-pointer text-NEUTRAL-200">
          {isOpen ? (iconOpen || defaultIconOpen) : (iconClosed || defaultIconClosed)}
        </div>
      </button>

      <div
        id="accordion-content"
        ref={contentRef}
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-250 opacity-100' : 'max-h-0 opacity-0'
        }`}
        aria-hidden={!isOpen}
      >
        <div className={`pt-3 ${contentClassName}`}>
          {typeof answer === 'string' ? (
            <p className="font-sans text-NEUTRAL-200 text-sm leading-5 tracking-[-0.5%]">
              {answer}
            </p>
          ) : (
            answer
          )}
        </div>
      </div>
    </div>
  );
};
