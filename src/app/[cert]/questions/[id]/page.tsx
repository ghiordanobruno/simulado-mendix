import { QuestionFormClient } from "@/components/QuestionFormClient";

export default async function EditQuestionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <QuestionFormClient questionId={id} />;
}
