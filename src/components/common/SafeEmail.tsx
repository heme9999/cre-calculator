import React from 'react';

const EMAIL_ADDRESS = 'hello@crecalculators.com';

export function SafeEmailLink({ className = '' }: { className?: string }) {
  const safeClass = className.replace(/"/g, '');
  const html = `<!--email_off--><a href="mailto:${EMAIL_ADDRESS}"${
    safeClass ? ` class="${safeClass}"` : ''
  }>${EMAIL_ADDRESS}</a><!--/email_off-->`;

  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

export function EmailOffText({ text }: { text: string }) {
  if (!text.includes(EMAIL_ADDRESS)) {
    return <>{text}</>;
  }

  const parts = text.split(EMAIL_ADDRESS);
  return (
    <>
      {parts.map((part, idx) => (
        <React.Fragment key={idx}>
          {part}
          {idx < parts.length - 1 && (
            <span
              dangerouslySetInnerHTML={{
                __html: `<!--email_off-->${EMAIL_ADDRESS}<!--/email_off-->`,
              }}
            />
          )}
        </React.Fragment>
      ))}
    </>
  );
}
