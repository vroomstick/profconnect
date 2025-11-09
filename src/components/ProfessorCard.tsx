import { Card, CardContent, CardHeader } from './ui/card';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Star, TrendingUp, BookOpen } from 'lucide-react';
import type { Professor } from '../App';

interface ProfessorCardProps {
  professor: Professor;
  onClick: () => void;
}

export function ProfessorCard({ professor, onClick }: ProfessorCardProps) {
  return (
    <Card 
      className="cursor-pointer hover:shadow-lg transition-shadow duration-200 overflow-hidden"
      onClick={onClick}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start gap-4">
          <Avatar className="w-16 h-16">
            <AvatarImage src={professor.image} alt={professor.name} />
            <AvatarFallback>{professor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="truncate">{professor.name}</h3>
                <p className="text-sm text-gray-600">{professor.department}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 mt-2">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm">{professor.rating}</span>
              <span className="text-sm text-gray-500">({professor.reviewCount})</span>
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-sm text-gray-700">
          <BookOpen className="w-4 h-4 text-purple-600" />
          <span>{professor.courses.length} courses</span>
        </div>
        
        <p className="text-sm text-gray-600 line-clamp-2">{professor.bio}</p>
        
        <div className="flex flex-wrap gap-1.5">
          {professor.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
          {professor.tags.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{professor.tags.length - 3}
            </Badge>
          )}
        </div>

        <div className="pt-2 border-t space-y-2">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-green-50 rounded-lg p-2">
              <p className="text-xs text-gray-600">Pass Rate</p>
              <p className="text-green-700">{professor.dataPoints.passRate}%</p>
            </div>
            <div className="bg-blue-50 rounded-lg p-2">
              <p className="text-xs text-gray-600">Avg GPA</p>
              <p className="text-blue-700">{professor.dataPoints.averageGPA}</p>
            </div>
          </div>
          
          <div className="flex items-center justify-between text-xs">
            <div>
              <span className="text-gray-500">Difficulty:</span>
              <span className="text-gray-700 ml-1">{professor.criteria.difficulty}/10</span>
            </div>
            <div className="flex items-center gap-1 text-purple-600">
              <TrendingUp className="w-3 h-3" />
              <span>{professor.dataPoints.wouldTakeAgain}% would retake</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
