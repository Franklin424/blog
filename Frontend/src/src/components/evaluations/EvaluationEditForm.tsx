"use client";

import React, { useState } from 'react';
import { Heading } from '@/components/ui/display/heading';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/display/card';
import { Label } from '@/components/ui/form-elements/label';
import { Checkbox } from '@/components/ui/form-elements/checkbox';
import { Input } from '@/components/ui/form-elements/input';
import { Textarea } from '@/components/ui/form-elements/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/form-elements/select';
import { Button } from '@/components/ui/form-elements/button';
import { ArrowLeft, Save } from 'lucide-react';
import Link from 'next/link';

type Evaluation = {
  id: string;
  name: string;
  type: string;
  subject: string;
  class: string;
  date: string;
  coefficient: number;
  maxScore: number;
  description?: string;
};

export default function EvaluationEditForm({ evaluation }: { evaluation: Evaluation }) {
  const classes = [
    { id: '6a', name: "6ème A" },
    { id: '6b', name: "6ème B" },
    { id: '5a', name: "5ème A" },
    { id: '5b', name: "5ème B" },
    { id: '4a', name: "4ème A" },
    { id: '3a', name: "3ème A" },
    { id: '3b', name: "3ème B" },
  ];

  const matieres = [
    'Mathématiques',
    'Français',
    'Anglais',
    'Sciences Physiques',
    'SVT',
    'Histoire-Géographie',
    'EPS',
    'Arts Plastiques',
    'Musique',
  ];

  // Initialise form state from evaluation prop
  const matchedClass = classes.find((c) => c.name === evaluation.class);
  const [selectedClasses, setSelectedClasses] = useState<string[]>(matchedClass ? [matchedClass.id] : []);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(evaluation.subject || null);

  const [intitule, setIntitule] = useState<string>(evaluation.name || '');
  const [dateEval, setDateEval] = useState<string>(evaluation.date || '');
  const [typeEvaluation, setTypeEvaluation] = useState<string | null>(evaluation.type || null);
  const [coefficient, setCoefficient] = useState<number>(evaluation.coefficient ?? 1);
  const [noteSur, setNoteSur] = useState<number>(evaluation.maxScore ?? 20);
  const [description, setDescription] = useState<string>(evaluation.description || '');

  const toggleClass = (id: string, checked: boolean) => {
    setSelectedClasses((prev) => {
      if (checked) return Array.from(new Set([...prev, id]));
      return prev.filter((p) => p !== id);
    });
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      id: evaluation.id,
      name: intitule,
      date: dateEval,
      type: typeEvaluation,
      coefficient,
      maxScore: noteSur,
      description,
      classes: selectedClasses,
      subject: selectedSubject,
    };
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <Heading title={`Modifier ${evaluation.name}`} description={`Modifier les détails de l'évaluation`} />
      </div>

      <form onSubmit={onSubmit} className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Informations de l'évaluation</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="intitule">Intitulé *</Label>
              <Input id="intitule" value={intitule} onChange={(e) => setIntitule(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Date *</Label>
              <Input id="date" type="date" value={dateEval} onChange={(e) => setDateEval(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type-evaluation">Type d'évaluation *</Label>
              <Select onValueChange={(v) => setTypeEvaluation(v)}>
                <SelectTrigger id="type-evaluation">
                  <SelectValue placeholder="Sélectionner..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Devoir">Devoir</SelectItem>
                  <SelectItem value="Interrogation">Interrogation</SelectItem>
                  <SelectItem value="Examen">Examen</SelectItem>
                  <SelectItem value="TP">TP</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="coefficient">Coefficient *</Label>
              <Input id="coefficient" type="number" value={coefficient} onChange={(e) => setCoefficient(Number(e.target.value))} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="note-sur">Note sur *</Label>
              <Input id="note-sur" type="number" value={noteSur} onChange={(e) => setNoteSur(Number(e.target.value))} />
            </div>
            <div className="col-span-2 space-y-2">
              <Label htmlFor="description">Description / Instructions</Label>
              <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sélection des classes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {classes.map((c) => (
                <div key={c.id} className="flex items-center space-x-2">
                  <Checkbox id={`class-${c.id}`} checked={selectedClasses.includes(c.id)} onCheckedChange={(checked) => toggleClass(c.id, checked === true)} />
                  <Label htmlFor={`class-${c.id}`}>{c.name}</Label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Matière</CardTitle>
          </CardHeader>
          <CardContent>
            <Select onValueChange={(v) => setSelectedSubject(v)}>
              <SelectTrigger id="select-matiere" className="w-[240px]">
                <SelectValue placeholder="Sélectionner une matière" />
              </SelectTrigger>
              <SelectContent>
                {matieres.map((m) => (
                  <SelectItem key={m} value={m}>{m}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        <div className="flex items-center space-x-2">
          <Button asChild variant="outline">
            <Link href="/my-school/evaluations/gestion" className="flex items-center">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour
            </Link>
          </Button>
          <Button type="submit">
            <Save className="mr-2 h-4 w-4" />
            Enregistrer
          </Button>
        </div>
      </form>
    </div>
  );
}
