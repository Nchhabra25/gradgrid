import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Users, GraduationCap } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import AlumniCard from '@/components/AlumniCard';
import { mockAlumni } from '@/data/mockData';

const Directory = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBatch, setSelectedBatch] = useState('all');
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');

  // Get unique values for filters
  const batches = [...new Set(mockAlumni.map(alumni => alumni.batch))].sort();
  const courses = [...new Set(mockAlumni.map(alumni => alumni.course))].sort();
  const locations = [...new Set(mockAlumni.map(alumni => alumni.location))].sort();

  // Filter alumni based on search and filters
  const filteredAlumni = useMemo(() => {
    return mockAlumni.filter(alumni => {
      const matchesSearch = 
        alumni.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        alumni.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        alumni.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
        alumni.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesBatch = selectedBatch === 'all' || alumni.batch === selectedBatch;
      const matchesCourse = selectedCourse === 'all' || alumni.course === selectedCourse;
      const matchesLocation = selectedLocation === 'all' || alumni.location === selectedLocation;

      return matchesSearch && matchesBatch && matchesCourse && matchesLocation;
    });
  }, [searchQuery, selectedBatch, selectedCourse, selectedLocation]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedBatch('all');
    setSelectedCourse('all');
    setSelectedLocation('all');
  };

  return (
    <div className="page-container section-padding-sm">
      <div className="container-width">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-4">
            <Users className="h-8 w-8 text-primary mr-3" />
            <h1 className="page-title">Alumni Directory</h1>
          </div>
          <p className="page-subtitle text-width">
            Connect with fellow alumni across different batches, courses, and locations. 
            Search by name, company, skills, or use filters to find the right connections.
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="glass rounded-2xl p-6 border-0 shadow-lg">
            {/* Search Bar */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search alumni by name, company, role, or skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 text-base border-0 bg-muted/50 focus:bg-background"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium text-muted-foreground">Filters:</span>
              </div>

              <Select value={selectedBatch} onValueChange={setSelectedBatch}>
                <SelectTrigger className="w-32 border-0 bg-muted/50">
                  <SelectValue placeholder="Batch" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Batches</SelectItem>
                  {batches.map(batch => (
                    <SelectItem key={batch} value={batch}>{batch}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                <SelectTrigger className="w-48 border-0 bg-muted/50">
                  <SelectValue placeholder="Course" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Courses</SelectItem>
                  {courses.map(course => (
                    <SelectItem key={course} value={course}>{course}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                <SelectTrigger className="w-36 border-0 bg-muted/50">
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  {locations.map(location => (
                    <SelectItem key={location} value={location}>{location}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {(searchQuery || selectedBatch !== 'all' || selectedCourse !== 'all' || selectedLocation !== 'all') && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearFilters}
                  className="border-muted-foreground/30 hover:bg-muted"
                >
                  Clear Filters
                </Button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Results Summary */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="px-3 py-1">
                <GraduationCap className="w-3 h-3 mr-1" />
                {filteredAlumni.length} Alumni Found
              </Badge>
              {filteredAlumni.filter(a => a.mentorshipAvailable).length > 0 && (
                <Badge className="gradient-secondary text-white border-0 px-3 py-1">
                  {filteredAlumni.filter(a => a.mentorshipAvailable).length} Available for Mentorship
                </Badge>
              )}
            </div>
          </div>
        </motion.div>

        {/* Alumni Grid */}
        {filteredAlumni.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="grid-responsive grid-3"
          >
            {filteredAlumni.map((alumni, index) => (
              <AlumniCard key={alumni.id} alumni={alumni} index={index} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center py-16"
          >
            <Users className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No Alumni Found</h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your search criteria or filters to find more alumni.
            </p>
            <Button onClick={clearFilters} variant="outline">
              Clear All Filters
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Directory;