import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Star, ThumbsUp, Brain, Scale, Lightbulb, Users, BookOpen, TrendingUp, Award, Clock } from 'lucide-react';
import type { Professor } from '../App';
import { RatingForm } from './RatingForm';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

interface ProfessorDetailProps {
  professor: Professor;
  open: boolean;
  onClose: () => void;
}

export function ProfessorDetail({ professor, open, onClose }: ProfessorDetailProps) {
  const [showRatingForm, setShowRatingForm] = useState(false);

  // Mock data for grade distribution
  const gradeDistribution = [
    { grade: 'A', count: 45 },
    { grade: 'B', count: 30 },
    { grade: 'C', count: 15 },
    { grade: 'D', count: 7 },
    { grade: 'F', count: 3 },
  ];

  // Mock data for difficulty over time (by course)
  const difficultyData = professor.courses.slice(0, 3).map((course, index) => ({
    name: course.split(':')[0],
    difficulty: professor.criteria.difficulty + (index - 1),
    students: Math.floor(Math.random() * 50) + 20,
  }));

  // Data for would take again pie chart
  const wouldTakeAgainData = [
    { name: 'Would Take Again', value: professor.dataPoints.wouldTakeAgain },
    { name: 'Would Not', value: 100 - professor.dataPoints.wouldTakeAgain },
  ];

  const COLORS = ['#10b981', '#ef4444'];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="sr-only">{professor.name}'s Profile</DialogTitle>
        </DialogHeader>

        {/* Profile Header */}
        <div className="flex flex-col sm:flex-row items-start gap-6 pb-6 border-b">
          <Avatar className="w-24 h-24">
            <AvatarImage src={professor.image} alt={professor.name} />
            <AvatarFallback>{professor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2>{professor.name}</h2>
                <p className="text-gray-600">{professor.department}</p>
                <p className="text-sm text-gray-600 mt-1">{professor.yearsTeaching} years teaching</p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1.5">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="text-xl">{professor.rating}</span>
                </div>
                <p className="text-sm text-gray-600">{professor.reviewCount} reviews</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              {professor.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="metrics">Metrics</TabsTrigger>
            <TabsTrigger value="data">Data</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6 mt-6">
            <div>
              <h3 className="text-sm mb-2">About</h3>
              <p className="text-gray-700">{professor.bio}</p>
            </div>

            <div>
              <h3 className="text-sm mb-3">Courses Taught</h3>
              <div className="space-y-2">
                {professor.courses.map((course) => (
                  <div key={course} className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                    <BookOpen className="w-4 h-4 text-purple-600" />
                    <span className="text-sm text-gray-700">{course}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <Award className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <p className="text-2xl text-green-600">{professor.dataPoints.passRate}%</p>
                    <p className="text-xs text-gray-600">Pass Rate</p>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <p className="text-2xl text-blue-600">{professor.dataPoints.averageGPA}</p>
                    <p className="text-xs text-gray-600">Avg GPA</p>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <Brain className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <p className="text-2xl text-purple-600">{professor.criteria.difficulty}/10</p>
                    <p className="text-xs text-gray-600">Difficulty</p>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <ThumbsUp className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
                    <p className="text-2xl text-indigo-600">{professor.dataPoints.wouldTakeAgain}%</p>
                    <p className="text-xs text-gray-600">Would Retake</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="pt-4 border-t">
              <Button 
                className="w-full" 
                onClick={() => setShowRatingForm(true)}
              >
                <ThumbsUp className="w-4 h-4 mr-2" />
                Rate This Professor
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="metrics" className="space-y-4 mt-6">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="bg-purple-100 rounded-full p-2">
                  <Brain className="w-5 h-5 text-purple-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm">Difficulty</span>
                    <span className="text-sm">{professor.criteria.difficulty}/10</span>
                  </div>
                  <div className="bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-purple-600 h-2 rounded-full transition-all"
                      style={{ width: `${professor.criteria.difficulty * 10}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-blue-100 rounded-full p-2">
                  <Scale className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm">Grading Fairness</span>
                    <span className="text-sm">{professor.criteria.gradingFairness}/10</span>
                  </div>
                  <div className="bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${professor.criteria.gradingFairness * 10}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-green-100 rounded-full p-2">
                  <Lightbulb className="w-5 h-5 text-green-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm">Teaching Quality</span>
                    <span className="text-sm">{professor.criteria.teachingQuality}/10</span>
                  </div>
                  <div className="bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full transition-all"
                      style={{ width: `${professor.criteria.teachingQuality * 10}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-amber-100 rounded-full p-2">
                  <Users className="w-5 h-5 text-amber-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm">Helpfulness</span>
                    <span className="text-sm">{professor.criteria.helpfulness}/10</span>
                  </div>
                  <div className="bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-amber-600 h-2 rounded-full transition-all"
                      style={{ width: `${professor.criteria.helpfulness * 10}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-red-100 rounded-full p-2">
                  <BookOpen className="w-5 h-5 text-red-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm">Course Load</span>
                    <span className="text-sm">{professor.criteria.courseLoad}/10</span>
                  </div>
                  <div className="bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-red-600 h-2 rounded-full transition-all"
                      style={{ width: `${professor.criteria.courseLoad * 10}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-indigo-100 rounded-full p-2">
                  <Lightbulb className="w-5 h-5 text-indigo-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm">Clarity</span>
                    <span className="text-sm">{professor.criteria.clarity}/10</span>
                  </div>
                  <div className="bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-indigo-600 h-2 rounded-full transition-all"
                      style={{ width: `${professor.criteria.clarity * 10}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <div className="bg-orange-100 rounded-full p-2">
                  <Clock className="w-5 h-5 text-orange-600" />
                </div>
                <div className="flex-1">
                  <span className="text-sm">Attendance Importance</span>
                  <p className="text-sm text-gray-600">{professor.dataPoints.attendanceImportance}/10</p>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="data" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Grade Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={gradeDistribution}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="grade" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#8b5cf6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Difficulty by Course</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={difficultyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis domain={[0, 10]} />
                    <Tooltip />
                    <Bar dataKey="difficulty" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Would Take Again</CardTitle>
              </CardHeader>
              <CardContent className="flex justify-center">
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={wouldTakeAgainData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {wouldTakeAgainData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {showRatingForm && (
          <RatingForm
            professorName={professor.name}
            onClose={() => setShowRatingForm(false)}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
