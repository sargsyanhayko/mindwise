import { useEffect, useState } from 'react';
import { supabase, TeamMember } from '../../lib/supabase';
import { Plus, CreditCard as Edit2, Trash2, Eye, EyeOff } from 'lucide-react';
import { TeamMemberForm } from './TeamMemberForm';

export const TeamManager = () => {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);

  useEffect(() => {
    fetchTeamMembers();
  }, []);

  const fetchTeamMembers = async () => {
    try {
      const { data, error } = await supabase
        .from('team_members')
        .select('*')
        .order('order_index', { ascending: true });

      if (error) throw error;
      setTeamMembers(data || []);
    } catch (error) {
      console.error('Error fetching team members:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this team member?')) return;

    try {
      const { error } = await supabase.from('team_members').delete().eq('id', id);
      if (error) throw error;
      fetchTeamMembers();
    } catch (error) {
      console.error('Error deleting team member:', error);
      alert('Failed to delete team member');
    }
  };

  const handleToggleActive = async (member: TeamMember) => {
    try {
      const { error } = await supabase
        .from('team_members')
        .update({ is_active: !member.is_active })
        .eq('id', member.id);

      if (error) throw error;
      fetchTeamMembers();
    } catch (error) {
      console.error('Error toggling team member:', error);
      alert('Failed to update team member');
    }
  };

  const handleEdit = (member: TeamMember) => {
    setEditingMember(member);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingMember(null);
    fetchTeamMembers();
  };

  if (loading) {
    return <div className="text-center py-8">Loading team members...</div>;
  }

  if (showForm) {
    return <TeamMemberForm member={editingMember} onClose={handleCloseForm} />;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Team Members Management</h2>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-slate-800 text-white px-4 py-2 rounded-lg hover:bg-slate-900 transition-colors"
        >
          <Plus size={20} />
          Add Team Member
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {teamMembers.map((member) => (
          <div key={member.id} className="bg-gray-50 rounded-lg p-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-24 h-24 bg-gray-300 rounded-lg overflow-hidden">
                {member.image_url && (
                  <img src={member.image_url} alt={member.full_name} className="w-full h-full object-cover" />
                )}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900">{member.full_name}</h3>
                <p className="text-sm text-gray-600 mb-2">{member.job_title}</p>
                {member.bio && <p className="text-sm text-gray-700 line-clamp-2">{member.bio}</p>}
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <button
                onClick={() => handleToggleActive(member)}
                className={`p-2 rounded-lg transition-colors ${
                  member.is_active
                    ? 'bg-green-100 text-green-700 hover:bg-green-200'
                    : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                }`}
                title={member.is_active ? 'Active' : 'Inactive'}
              >
                {member.is_active ? <Eye size={20} /> : <EyeOff size={20} />}
              </button>
              <button
                onClick={() => handleEdit(member)}
                className="p-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
              >
                <Edit2 size={20} />
              </button>
              <button
                onClick={() => handleDelete(member.id)}
                className="p-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
              >
                <Trash2 size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {teamMembers.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No team members yet. Click "Add Team Member" to create one.
        </div>
      )}
    </div>
  );
};
