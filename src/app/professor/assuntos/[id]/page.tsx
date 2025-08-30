
import { placeholderTopics } from "@/lib/placeholder-data";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";

export default function AssuntoDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const topic = placeholderTopics.find((t) => t.id === params.id);

  if (!topic) {
    notFound();
  }

  return (
    <div className="space-y-6">
       <div>
        <Button asChild variant="outline" size="sm">
            <Link href="/professor/assuntos">
                <ArrowLeft className="mr-2" />
                Voltar para Assuntos
            </Link>
        </Button>
       </div>
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <CardTitle className="font-headline">{topic.name}</CardTitle>
            <Badge variant="outline" className="font-mono">{topic.code}</Badge>
          </div>
          <CardDescription>Matéria: {topic.subjectName}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">Descrição</h3>
            <p className="text-muted-foreground">{topic.description}</p>
          </div>
          {topic.studyMaterialUrl && (
            <div>
              <h3 className="font-semibold mb-2">Material de Estudo</h3>
              <Button asChild variant="secondary">
                <a
                  href={topic.studyMaterialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Acessar Material
                  <ExternalLink className="ml-2" />
                </a>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
