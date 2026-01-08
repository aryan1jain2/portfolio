import React from 'react';

const SocialLinks = () => {
  const socialPlatforms = [
    {
      social : 'Linkedin',
      socialLink : 'https://www.linkedin.com/in/aryan-jain-4627171ab/'
    },
    {
      social : 'GitHub',
      socialLink : 'https://github.com/aryan1jain2',
    }, 
    {
      social : 'Twitter',
      socialLink : 'https://x.com/0zh1n',
    }
  ];

  return (
    <div className="flex overflow-hidden h-full flex-col justify-center py-5 px-5 w-full text-base font-light uppercase bg-green-100 rounded-3xl">
      <ul className="flex gap-10 justify-between items-center">
        {socialPlatforms.map((platform) => (
          <li key={platform.social} className="self-stretch my-7 mx-auto md:my-auto">
            <a target="_blank" href={`${platform.socialLink}`}>{platform.social}</a>
          </li>
        ))}
      </ul>
    </div>                   
  );
};

export default SocialLinks;