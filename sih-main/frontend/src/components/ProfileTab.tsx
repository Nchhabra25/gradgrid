import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Building, MapPin, Calendar, Edit3, Save, X, Linkedin, Github, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { profileAPI } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  employmentStatus?: string;
  batch?: string;
  course?: string;
  company?: string;
  position?: string;
  location?: string;
  bio?: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
  createdAt: string;
}

interface ProfileTabProps {
  user: User;
}

const ProfileTab: React.FC<ProfileTabProps> = ({ user }) => {
  const { updateUser } = useAuth();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name || '',
    employmentStatus: user.employmentStatus || 'employed',
    batch: user.batch || '',
    course: user.course || '',
    company: user.company || '',
    position: user.position || '',
    location: user.location || '',
    bio: user.bio || '',
    linkedin: user.linkedin || '',
    github: user.github || '',
    portfolio: user.portfolio || '',
  });

  // Update form data when user prop changes
  useEffect(() => {
    setFormData({
      name: user.name || '',
      employmentStatus: user.employmentStatus || 'employed',
      batch: user.batch || '',
      course: user.course || '',
      company: user.company || '',
      position: user.position || '',
      location: user.location || '',
      bio: user.bio || '',
      linkedin: user.linkedin || '',
      github: user.github || '',
      portfolio: user.portfolio || '',
    });
  }, [user]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      console.log('Sending profile update:', formData);
      const response = await profileAPI.updateProfile(formData);
      console.log('Profile update response:', response);
      updateUser(response.data.profile);
      setIsEditing(false);
      toast({
        title: "Profile Updated",
        description: "Your profile has been updated successfully",
      });
    } catch (error: any) {
      console.error('Update profile error:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to update profile. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user.name || '',
      employmentStatus: user.employmentStatus || 'employed',
      batch: user.batch || '',
      course: user.course || '',
      company: user.company || '',
      position: user.position || '',
      location: user.location || '',
      bio: user.bio || '',
      linkedin: user.linkedin || '',
      github: user.github || '',
      portfolio: user.portfolio || '',
    });
    setIsEditing(false);
  };

  const employmentStatusOptions = [
    { value: 'employed', label: 'Employed' },
    { value: 'unemployed', label: 'Unemployed' },
    { value: 'freelancer', label: 'Freelancer' },
    { value: 'entrepreneur', label: 'Entrepreneur' },
    { value: 'student', label: 'Student' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">Profile Information</h2>
          <p className="text-muted-foreground">Manage your alumni profile and professional details</p>
        </div>
        <Button
          variant={isEditing ? "outline" : "default"}
          onClick={() => setIsEditing(!isEditing)}
          className={isEditing ? "glass border-primary/30 hover:bg-primary/10" : "gradient-primary text-white border-0"}
        >
          {isEditing ? (
            <>
              <X className="w-4 h-4 mr-2" />
              Cancel
            </>
          ) : (
            <>
              <Edit3 className="w-4 h-4 mr-2" />
              Edit Profile
            </>
          )}
        </Button>
      </div>

      {/* Profile Card */}
      <Card className="glass border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center">
            <User className="w-5 h-5 mr-2 text-primary" />
            Personal Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="name">Full Name</Label>
              {isEditing ? (
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="mt-1 border-0 bg-muted/50 focus:bg-background"
                />
              ) : (
                <p className="mt-1 text-sm font-medium">{user.name || 'Not provided'}</p>
              )}
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <p className="mt-1 text-sm font-medium flex items-center">
                <Mail className="w-4 h-4 mr-2 text-muted-foreground" />
                {user.email}
              </p>
            </div>

            <div>
              <Label htmlFor="employmentStatus">Employment Status</Label>
              {isEditing ? (
                <Select value={formData.employmentStatus} onValueChange={(value) => handleInputChange('employmentStatus', value)}>
                  <SelectTrigger className="mt-1 border-0 bg-muted/50 focus:bg-background">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {employmentStatusOptions.map(option => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <p className="mt-1">
                  <Badge variant="secondary" className="text-xs">
                    {user.employmentStatus || 'Not specified'}
                  </Badge>
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="role">Role</Label>
              <p className="mt-1">
                <Badge className="gradient-primary text-white border-0 text-xs">
                  {user.role}
                </Badge>
              </p>
            </div>
          </div>

          {/* Academic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="batch">Batch/Year</Label>
              {isEditing ? (
                <Input
                  id="batch"
                  value={formData.batch}
                  onChange={(e) => handleInputChange('batch', e.target.value)}
                  placeholder="e.g., 2019"
                  className="mt-1 border-0 bg-muted/50 focus:bg-background"
                />
              ) : (
                <p className="mt-1 text-sm font-medium">{user.batch || 'Not provided'}</p>
              )}
            </div>

            <div>
              <Label htmlFor="course">Course</Label>
              {isEditing ? (
                <Input
                  id="course"
                  value={formData.course}
                  onChange={(e) => handleInputChange('course', e.target.value)}
                  placeholder="e.g., Computer Science"
                  className="mt-1 border-0 bg-muted/50 focus:bg-background"
                />
              ) : (
                <p className="mt-1 text-sm font-medium">{user.course || 'Not provided'}</p>
              )}
            </div>
          </div>

          {/* Professional Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="company">Company</Label>
              {isEditing ? (
                <Input
                  id="company"
                  value={formData.company}
                  onChange={(e) => handleInputChange('company', e.target.value)}
                  placeholder="e.g., Google"
                  className="mt-1 border-0 bg-muted/50 focus:bg-background"
                />
              ) : (
                <p className="mt-1 text-sm font-medium flex items-center">
                  <Building className="w-4 h-4 mr-2 text-muted-foreground" />
                  {user.company || 'Not provided'}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="position">Position</Label>
              {isEditing ? (
                <Input
                  id="position"
                  value={formData.position}
                  onChange={(e) => handleInputChange('position', e.target.value)}
                  placeholder="e.g., Software Engineer"
                  className="mt-1 border-0 bg-muted/50 focus:bg-background"
                />
              ) : (
                <p className="mt-1 text-sm font-medium">{user.position || 'Not provided'}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="location">Location</Label>
              {isEditing ? (
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  placeholder="e.g., Bangalore, India"
                  className="mt-1 border-0 bg-muted/50 focus:bg-background"
                />
              ) : (
                <p className="mt-1 text-sm font-medium flex items-center">
                  <MapPin className="w-4 h-4 mr-2 text-muted-foreground" />
                  {user.location || 'Not provided'}
                </p>
              )}
            </div>
          </div>

          {/* Bio */}
          <div>
            <Label htmlFor="bio">Bio</Label>
            {isEditing ? (
              <Textarea
                id="bio"
                value={formData.bio}
                onChange={(e) => handleInputChange('bio', e.target.value)}
                placeholder="Tell us about yourself..."
                rows={4}
                className="mt-1 border-0 bg-muted/50 focus:bg-background resize-none"
              />
            ) : (
              <p className="mt-1 text-sm text-muted-foreground">
                {user.bio || 'No bio provided'}
              </p>
            )}
          </div>

          {/* Social Links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <Label htmlFor="linkedin">LinkedIn</Label>
              {isEditing ? (
                <Input
                  id="linkedin"
                  value={formData.linkedin}
                  onChange={(e) => handleInputChange('linkedin', e.target.value)}
                  placeholder="https://linkedin.com/in/username"
                  className="mt-1 border-0 bg-muted/50 focus:bg-background"
                />
              ) : (
                <p className="mt-1 text-sm font-medium flex items-center">
                  <Linkedin className="w-4 h-4 mr-2 text-muted-foreground" />
                  {user.linkedin ? (
                    <a href={user.linkedin} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                      View Profile
                    </a>
                  ) : (
                    'Not provided'
                  )}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="github">GitHub</Label>
              {isEditing ? (
                <Input
                  id="github"
                  value={formData.github}
                  onChange={(e) => handleInputChange('github', e.target.value)}
                  placeholder="https://github.com/username"
                  className="mt-1 border-0 bg-muted/50 focus:bg-background"
                />
              ) : (
                <p className="mt-1 text-sm font-medium flex items-center">
                  <Github className="w-4 h-4 mr-2 text-muted-foreground" />
                  {user.github ? (
                    <a href={user.github} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                      View Profile
                    </a>
                  ) : (
                    'Not provided'
                  )}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="portfolio">Portfolio</Label>
              {isEditing ? (
                <Input
                  id="portfolio"
                  value={formData.portfolio}
                  onChange={(e) => handleInputChange('portfolio', e.target.value)}
                  placeholder="https://yourportfolio.com"
                  className="mt-1 border-0 bg-muted/50 focus:bg-background"
                />
              ) : (
                <p className="mt-1 text-sm font-medium flex items-center">
                  <Globe className="w-4 h-4 mr-2 text-muted-foreground" />
                  {user.portfolio ? (
                    <a href={user.portfolio} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                      View Portfolio
                    </a>
                  ) : (
                    'Not provided'
                  )}
                </p>
              )}
            </div>
          </div>

          {/* Member Since */}
          <div className="pt-4 border-t">
            <p className="text-sm text-muted-foreground flex items-center">
              <Calendar className="w-4 h-4 mr-2" />
              Member since {new Date(user.createdAt).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>

          {/* Save Button */}
          {isEditing && (
            <div className="flex justify-end space-x-3 pt-4 border-t">
              <Button
                variant="outline"
                onClick={handleCancel}
                disabled={isLoading}
                className="glass border-primary/30 hover:bg-primary/10"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSave}
                disabled={isLoading}
                className="gradient-primary text-white border-0"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </>
                )}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ProfileTab;
