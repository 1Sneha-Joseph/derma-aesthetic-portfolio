import React, { useState, useMemo } from 'react';
import SectionWrapper from '../ui/SectionWrapper';
import { TeamMember, ProfessionalCategory } from '../../types';
import { TEAM_MEMBERS_DATA } from '../../constants';
import { LinkedInIcon, TwitterIcon, InstagramIcon } from '../icons/SocialIcons';

interface TeamMemberCardProps {
  member: TeamMember;
  index: number;
}

const TeamMemberCard: React.FC<TeamMemberCardProps> = ({ member, index }) => {
  return (
    <div 
      className="bg-white dark:bg-brand-dark-bg-light rounded-xl shadow-lg dark:shadow-brand-dark-border/30 text-center p-6 group transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 opacity-0 animate-fade-in-up"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <img 
        src={member.imageUrl} 
        alt={member.name} 
        className="w-36 h-36 rounded-full mx-auto mb-4 object-cover border-4 border-brand-teal-light dark:border-brand-teal-dark group-hover:border-brand-teal-medium dark:group-hover:border-brand-teal-DEFAULT transition-all duration-300"
      />
      <h3 className="text-xl font-playfair font-semibold text-brand-teal-dark dark:text-brand-teal-light mb-1">{member.name}</h3>
      <p className="text-brand-teal-medium dark:text-brand-teal-DEFAULT font-medium text-sm mb-1">{member.title}</p>
      <p className="text-gray-500 dark:text-brand-dark-text-secondary text-xs font-lato mb-3">{member.specialization}</p>
      <p className="text-gray-600 dark:text-brand-dark-text-primary font-lato text-sm mb-4 leading-relaxed h-20 overflow-hidden text-ellipsis">
        {member.bio.substring(0, 100)}{member.bio.length > 100 ? "..." : ""}
      </p>
      {member.socialLinks && (
        <div className="flex justify-center space-x-3 mt-3">
          {member.socialLinks.map(link => (
            <a key={link.platform} href={link.url} target="_blank" rel="noopener noreferrer" className="text-gray-500 dark:text-brand-dark-text-secondary hover:text-brand-teal dark:hover:text-brand-teal-light transition-colors">
              {link.platform === 'linkedin' && <LinkedInIcon size={20} />}
              {link.platform === 'twitter' && <TwitterIcon size={20} />}
              {link.platform === 'instagram' && <InstagramIcon size={20} />}
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

interface TeamSectionProps {
  id: string;
}

const TeamSection: React.FC<TeamSectionProps> = ({ id }) => {
  const [activeFilter, setActiveFilter] = useState<ProfessionalCategory | 'All'>('All');

  const categories = useMemo(() => ['All', ...Object.values(ProfessionalCategory)], []);

  const filteredTeamMembers = useMemo(() => {
    if (activeFilter === 'All') {
      return TEAM_MEMBERS_DATA;
    }
    return TEAM_MEMBERS_DATA.filter(member => member.category === activeFilter);
  }, [activeFilter]);

  return (
    <SectionWrapper 
      id={id} 
      title="Meet Our Experts" 
      subtitle="A dedicated team of professionals committed to your aesthetic journey."
      // bgClass is now defaulted by SectionWrapper
    >
      <div className="flex justify-center flex-wrap gap-2 md:gap-3 mb-10 md:mb-12">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setActiveFilter(category as ProfessionalCategory | 'All')}
            className={`px-4 py-2 md:px-6 md:py-2.5 rounded-full text-sm font-medium transition-all duration-300 ease-in-out
                        ${activeFilter === category 
                          ? 'bg-brand-teal-medium text-white dark:text-brand-dark-bg shadow-md' 
                          : 'bg-gray-100 dark:bg-brand-dark-bg-light text-gray-700 dark:text-brand-dark-text-secondary hover:bg-brand-teal-extralight dark:hover:bg-brand-dark-border hover:text-brand-teal-dark dark:hover:text-brand-dark-text-primary'
                        }`}
          >
            {category}
          </button>
        ))}
      </div>

      {filteredTeamMembers.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTeamMembers.map((member, index) => (
            <TeamMemberCard key={member.id} member={member} index={index} />
          ))}
        </div>
      ) : (
         <p className="text-center text-gray-600 dark:text-brand-dark-text-secondary font-lato text-lg">No team members found for this category.</p>
      )}
    </SectionWrapper>
  );
};

export default TeamSection;