import React, { useState, useEffect, useRef } from 'react';
import figlet from 'figlet';

import poisonFontRaw from '../../assets/fonts/Poison.flf?raw';
import smallPoisonFontRaw from '../../assets/fonts/Small_Poison.flf?raw';

function combineFiglet(parts: string[]) {
  const renderedLines = parts.map(part =>
    part
      .split('\n')
      .slice(0, -1)
  );

  const maxHeight = Math.max(
    ...renderedLines.map(lines => lines.length)
  );

  const verticallyAligned = renderedLines.map(lines => {
    const missing = maxHeight - lines.length;

    const topPadding = missing === 0 ? 0 : Math.floor(missing / 2) + 2;
    const bottomPadding = missing === 0 ? 0 : Math.ceil(missing / 2) - 2;

    return [
      ...Array(topPadding).fill(''),
      ...lines,
      ...Array(bottomPadding).fill(''),
    ];
  });

  const widths = verticallyAligned.map(lines =>
    Math.max(...lines.map(line => line.length))
  );

  const output: string[] = [];

  for (let row = 0; row < maxHeight; row++) {
    output.push(
      verticallyAligned
        .map((lines, index) => {
          const current = lines[row] ?? '';
          return current.padEnd(widths[index], ' ');
        })
        .join('')
    );
  }

  return output.join('\n');
}

function renderFiglet(
  text: string,
  font: string
): Promise<string> {
  return new Promise(resolve => {
    figlet.text(
      text,
      { font },
      (err, data) => {
        resolve(err ? '' : data || '');
      }
    );
  });
}

export default function PoisonText({ text }: { text: string }) {
  const [asciiText, setAsciiText] = useState('');
  const [fontSize, setFontSize] = useState(14);

  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    if (!containerRef.current || !textRef.current) return;

    const resize = () => {
      const container = containerRef.current!;
      const textElement = textRef.current!;

      const availableWidth = container.clientWidth;
      const textWidth = textElement.scrollWidth;

      if (textWidth > availableWidth) {
        const ratio = availableWidth / textWidth;

        setFontSize(prev =>
          Math.max(6, prev * ratio)
        );
      }
    };

    resize();
  }, [asciiText]);

  useEffect(() => {
    figlet.parseFont('Poison', poisonFontRaw);
    figlet.parseFont('Small_Poison', smallPoisonFontRaw);

    async function generate() {
      const chunks =
        text.match(/[A-Z]+|[a-z]+|[^a-zA-Z]+/g) || [];

      const rendered = await Promise.all(
        chunks.map(chunk => {
          const isLowercase = /^[a-z]+$/.test(chunk);

          return renderFiglet(
            chunk,
            isLowercase ? 'Small_Poison' : 'Poison'
          );
        })
      );

      setAsciiText(combineFiglet(rendered));
      setFontSize(14); // reset when text changes
    }

    generate();
  }, [text]);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        overflow: 'hidden',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      <pre
        ref={textRef}
        style={{
          fontFamily: 'monospace',
          lineHeight: '1',
          fontSize: `${fontSize}px`,
          margin: 0,
          whiteSpace: 'pre',
        }}
      >
        {asciiText}
      </pre>
    </div>
  );
}