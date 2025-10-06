// import { useEffect, useState } from 'react';
// import { Linkedin, Twitter, Globe } from 'lucide-react';
// import { supabase, TeamMember } from '../lib/supabase';

// export const Team = () => {
//   const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchTeamMembers();
//   }, []);

//   const fetchTeamMembers = async () => {
//     try {
//       const { data, error } = await supabase
//         .from('team_members')
//         .select('*')
//         .eq('is_active', true)
//         .order('order_index', { ascending: true });

//       if (error) throw error;
//       setTeamMembers(data || []);
//     } catch (error) {
//       console.error('Error fetching team members:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <section id="team" className="py-20 bg-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <div className="animate-pulse">Loading team members...</div>
//         </div>
//       </section>
//     );
//   }

//   return (
//     <section id="team" className="py-20 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our team</h2>
//         </div>

//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {teamMembers.map((member) => (
//             <div key={member.id} className="text-center group">
//               <div className="aspect-square mb-6 overflow-hidden rounded-2xl bg-gray-200">
//                 {member.image_url ? (
//                   <img
//                     src={member.image_url}
//                     alt={member.full_name}
//                     className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
//                   />
//                 ) : (
//                   <div className="w-full h-full flex items-center justify-center text-gray-400">
//                     No image
//                   </div>
//                 )}
//               </div>
//               <h3 className="text-xl font-bold text-gray-900 mb-1">{member.full_name}</h3>
//               <p className="text-gray-600 mb-4">{member.job_title}</p>
//               {member.bio && (
//                 <p className="text-sm text-gray-600 mb-6 leading-relaxed">{member.bio}</p>
//               )}
//               <div className="flex justify-center gap-4">
//                 {member.linkedin_url && (
//                   <a
//                     href={member.linkedin_url}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="text-gray-600 hover:text-gray-900 transition-colors"
//                   >
//                     <Linkedin size={20} />
//                   </a>
//                 )}
//                 {member.twitter_url && (
//                   <a
//                     href={member.twitter_url}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="text-gray-600 hover:text-gray-900 transition-colors"
//                   >
//                     <Twitter size={20} />
//                   </a>
//                 )}
//                 {member.website_url && (
//                   <a
//                     href={member.website_url}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="text-gray-600 hover:text-gray-900 transition-colors"
//                   >
//                     <Globe size={20} />
//                   </a>
//                 )}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };
