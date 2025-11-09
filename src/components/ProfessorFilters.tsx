import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { Slider } from './ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Button } from './ui/button';
import { FilterX } from 'lucide-react';
import type { Professor } from '../App';

interface ProfessorFiltersProps {
  professors: Professor[];
  onFilterChange: (filtered: Professor[]) => void;
}

export function ProfessorFilters({ professors, onFilterChange }: ProfessorFiltersProps) {
  const [minRating, setMinRating] = useState(0);
  const [maxDifficulty, setMaxDifficulty] = useState(10);
  const [minGradingFairness, setMinGradingFairness] = useState(0);
  const [minTeachingQuality, setMinTeachingQuality] = useState(0);
  const [department, setDepartment] = useState('all');
  const [minPassRate, setMinPassRate] = useState(0);

  // Get unique departments
  const departments = Array.from(new Set(professors.map(p => p.department))).sort();

  useEffect(() => {
    let filtered = professors.filter((professor) => {
      if (professor.rating < minRating) return false;
      if (professor.criteria.difficulty > maxDifficulty) return false;
      if (professor.criteria.gradingFairness < minGradingFairness) return false;
      if (professor.criteria.teachingQuality < minTeachingQuality) return false;
      if (professor.dataPoints.passRate < minPassRate) return false;
      if (department !== 'all' && professor.department !== department) return false;
      return true;
    });
    
    onFilterChange(filtered);
  }, [minRating, maxDifficulty, minGradingFairness, minTeachingQuality, department, minPassRate, professors, onFilterChange]);

  const resetFilters = () => {
    setMinRating(0);
    setMaxDifficulty(10);
    setMinGradingFairness(0);
    setMinTeachingQuality(0);
    setDepartment('all');
    setMinPassRate(0);
  };

  return (
    <Card className="sticky top-24">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Filters</CardTitle>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={resetFilters}
            className="h-8 px-2"
          >
            <FilterX className="w-4 h-4 mr-1" />
            Reset
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label className="text-sm">Department</Label>
          <Select value={department} onValueChange={setDepartment}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              {departments.map((dept) => (
                <SelectItem key={dept} value={dept}>
                  {dept}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-sm">Min Rating</Label>
            <span className="text-sm text-gray-600">{minRating.toFixed(1)}</span>
          </div>
          <Slider
            value={[minRating]}
            onValueChange={(value) => setMinRating(value[0])}
            max={5}
            step={0.5}
            className="w-full"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-sm">Max Difficulty</Label>
            <span className="text-sm text-gray-600">{maxDifficulty}</span>
          </div>
          <Slider
            value={[maxDifficulty]}
            onValueChange={(value) => setMaxDifficulty(value[0])}
            max={10}
            step={1}
            className="w-full"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-sm">Min Grading Fairness</Label>
            <span className="text-sm text-gray-600">{minGradingFairness}</span>
          </div>
          <Slider
            value={[minGradingFairness]}
            onValueChange={(value) => setMinGradingFairness(value[0])}
            max={10}
            step={1}
            className="w-full"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-sm">Min Teaching Quality</Label>
            <span className="text-sm text-gray-600">{minTeachingQuality}</span>
          </div>
          <Slider
            value={[minTeachingQuality]}
            onValueChange={(value) => setMinTeachingQuality(value[0])}
            max={10}
            step={1}
            className="w-full"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-sm">Min Pass Rate</Label>
            <span className="text-sm text-gray-600">{minPassRate}%</span>
          </div>
          <Slider
            value={[minPassRate]}
            onValueChange={(value) => setMinPassRate(value[0])}
            max={100}
            step={5}
            className="w-full"
          />
        </div>

        <div className="pt-4 border-t">
          <p className="text-xs text-gray-500">
            Filter professors based on student reviews and performance data
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
