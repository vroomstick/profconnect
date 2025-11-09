import { useState } from 'react';
import { ProfessorCard } from './components/ProfessorCard';
import { ProfessorFilters } from './components/ProfessorFilters';
import { ProfessorDetail } from './components/ProfessorDetail';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { GraduationCap, Star, TrendingUp } from 'lucide-react';

export interface Professor {
  id: string;
  name: string;
  department: string;
  image: string;
  bio: string;
  rating: number;
  reviewCount: number;
  courses: string[];
  criteria: {
    difficulty: number;
    gradingFairness: number;
    teachingQuality: number;
    helpfulness: number;
    courseLoad: number;
    clarity: number;
  };
  dataPoints: {
    passRate: number;
    averageGPA: number;
    attendanceImportance: number;
    examDifficulty: number;
    wouldTakeAgain: number;
  };
  tags: string[];
  yearsTeaching: number;
}

const mockProfessors: Professor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Mitchell',
    department: 'Computer Science',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    bio: 'Specializes in artificial intelligence and machine learning. Known for engaging lectures and practical assignments that prepare students for industry.',
    rating: 4.8,
    reviewCount: 156,
    courses: ['CS 101: Intro to Programming', 'CS 401: Machine Learning', 'CS 450: AI Systems'],
    criteria: {
      difficulty: 7,
      gradingFairness: 9,
      teachingQuality: 9,
      helpfulness: 9,
      courseLoad: 7,
      clarity: 8,
    },
    dataPoints: {
      passRate: 92,
      averageGPA: 3.4,
      attendanceImportance: 7,
      examDifficulty: 7,
      wouldTakeAgain: 88,
    },
    tags: ['Engaging', 'Fair Grader', 'Helpful', 'Challenging'],
    yearsTeaching: 8,
  },
  {
    id: '2',
    name: 'Prof. James Chen',
    department: 'Mathematics',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    bio: 'Mathematics professor with a passion for making calculus accessible. Office hours are always welcoming and helpful.',
    rating: 4.9,
    reviewCount: 203,
    courses: ['MATH 201: Calculus I', 'MATH 202: Calculus II', 'MATH 305: Differential Equations'],
    criteria: {
      difficulty: 6,
      gradingFairness: 10,
      teachingQuality: 9,
      helpfulness: 10,
      courseLoad: 6,
      clarity: 9,
    },
    dataPoints: {
      passRate: 89,
      averageGPA: 3.2,
      attendanceImportance: 8,
      examDifficulty: 6,
      wouldTakeAgain: 94,
    },
    tags: ['Very Helpful', 'Clear', 'Fair', 'Patient'],
    yearsTeaching: 12,
  },
  {
    id: '3',
    name: 'Dr. Emily Rodriguez',
    department: 'Psychology',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
    bio: 'Clinical psychologist and researcher. Creates an interactive classroom environment with real-world case studies.',
    rating: 4.7,
    reviewCount: 134,
    courses: ['PSY 101: Intro to Psychology', 'PSY 320: Abnormal Psychology', 'PSY 410: Clinical Methods'],
    criteria: {
      difficulty: 5,
      gradingFairness: 8,
      teachingQuality: 9,
      helpfulness: 8,
      courseLoad: 5,
      clarity: 8,
    },
    dataPoints: {
      passRate: 95,
      averageGPA: 3.6,
      attendanceImportance: 6,
      examDifficulty: 5,
      wouldTakeAgain: 85,
    },
    tags: ['Interactive', 'Interesting', 'Easy Grader', 'Flexible'],
    yearsTeaching: 6,
  },
  {
    id: '4',
    name: 'Prof. Michael Thompson',
    department: 'Business',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    bio: 'Former executive with 15 years in Fortune 500 companies. Brings real-world business experience to the classroom.',
    rating: 4.5,
    reviewCount: 98,
    courses: ['BUS 301: Business Strategy', 'BUS 450: Corporate Finance', 'BUS 490: Capstone Project'],
    criteria: {
      difficulty: 8,
      gradingFairness: 7,
      teachingQuality: 8,
      helpfulness: 7,
      courseLoad: 8,
      clarity: 7,
    },
    dataPoints: {
      passRate: 84,
      averageGPA: 3.1,
      attendanceImportance: 9,
      examDifficulty: 8,
      wouldTakeAgain: 78,
    },
    tags: ['Experienced', 'Tough Grader', 'Practical', 'High Standards'],
    yearsTeaching: 10,
  },
  {
    id: '5',
    name: 'Dr. Amanda Stevens',
    department: 'English Literature',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
    bio: 'Shakespeare scholar and published author. Creates thought-provoking discussions and encourages creative thinking.',
    rating: 4.6,
    reviewCount: 167,
    courses: ['ENG 201: British Literature', 'ENG 350: Shakespeare', 'ENG 401: Literary Theory'],
    criteria: {
      difficulty: 6,
      gradingFairness: 8,
      teachingQuality: 9,
      helpfulness: 8,
      courseLoad: 7,
      clarity: 7,
    },
    dataPoints: {
      passRate: 91,
      averageGPA: 3.3,
      attendanceImportance: 7,
      examDifficulty: 6,
      wouldTakeAgain: 82,
    },
    tags: ['Passionate', 'Discussion-Heavy', 'Insightful', 'Fair'],
    yearsTeaching: 9,
  },
  {
    id: '6',
    name: 'Prof. David Park',
    department: 'Physics',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    bio: 'Experimental physicist with research in quantum mechanics. Labs are hands-on and demonstrations are memorable.',
    rating: 4.4,
    reviewCount: 112,
    courses: ['PHYS 101: General Physics', 'PHYS 301: Quantum Mechanics', 'PHYS 405: Advanced Lab'],
    criteria: {
      difficulty: 9,
      gradingFairness: 7,
      teachingQuality: 8,
      helpfulness: 7,
      courseLoad: 9,
      clarity: 6,
    },
    dataPoints: {
      passRate: 79,
      averageGPA: 2.9,
      attendanceImportance: 8,
      examDifficulty: 9,
      wouldTakeAgain: 72,
    },
    tags: ['Very Challenging', 'Smart', 'Lab-Intensive', 'Rigorous'],
    yearsTeaching: 15,
  },
];

export default function App() {
  const [selectedProfessor, setSelectedProfessor] = useState<Professor | null>(null);
  const [filteredProfessors, setFilteredProfessors] = useState<Professor[]>(mockProfessors);
  const [activeTab, setActiveTab] = useState('browse');

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-purple-600 to-indigo-600 rounded-lg p-2">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
                  ProfConnect
                </h1>
                <p className="text-sm text-gray-600">Data-driven professor reviews</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-right hidden sm:block">
                <p className="text-sm text-gray-600">{filteredProfessors.length} professors found</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="browse" className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              Browse
            </TabsTrigger>
            <TabsTrigger value="top-rated" className="flex items-center gap-2">
              <Star className="w-4 h-4" />
              Top Rated
            </TabsTrigger>
          </TabsList>

          <TabsContent value="browse" className="mt-0">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Filters Sidebar */}
              <div className="lg:col-span-1">
                <ProfessorFilters
                  professors={mockProfessors}
                  onFilterChange={setFilteredProfessors}
                />
              </div>

              {/* Professor Cards Grid */}
              <div className="lg:col-span-3">
                {filteredProfessors.length === 0 ? (
                  <div className="text-center py-12">
                    <GraduationCap className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-gray-600 mb-2">No professors found</h3>
                    <p className="text-sm text-gray-500">Try adjusting your filters</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredProfessors.map((professor) => (
                      <ProfessorCard
                        key={professor.id}
                        professor={professor}
                        onClick={() => setSelectedProfessor(professor)}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="top-rated" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...mockProfessors]
                .sort((a, b) => b.rating - a.rating)
                .map((professor) => (
                  <ProfessorCard
                    key={professor.id}
                    professor={professor}
                    onClick={() => setSelectedProfessor(professor)}
                  />
                ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Detail Dialog */}
      {selectedProfessor && (
        <ProfessorDetail
          professor={selectedProfessor}
          open={!!selectedProfessor}
          onClose={() => setSelectedProfessor(null)}
        />
      )}
    </div>
  );
}
