import React from 'react';

const socialPlatforms = [
  { social: 'LinkedIn', socialLink: 'https://www.linkedin.com/in/aryan-jain-4627171ab/' },
  { social: 'GitHub',   socialLink: 'https://github.com/aryan1jain2' },
  { social: 'Twitter',  socialLink: 'https://x.com/0zh1n' },
];

const SocialLinks = () => {
  return (
    <div className="flex overflow-hidden h-full flex-col justify-center box bg-neutral-900 w-full">
      <ul className="flex gap-8 justify-center items-center">
        {socialPlatforms.map((platform) => (
          <li key={platform.social}>
            <a
              target="_blank"
              rel="noreferrer"
              href={platform.socialLink}
              className="text-sm uppercase tracking-widest text-neutral-400 hover:text-emerald-400 transition-colors"
            >
              {platform.social}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SocialLinks;
