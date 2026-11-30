import { CheckForm } from '@/components/check-form';
import { CheckSide } from '@/components/check-side';

export default function CheckPage() {
  return (
    <div className="check-page">
      <section className="check-left">
        <h1 className="check-title">Start with the post.</h1>
        <p className="check-lead">
          Share the exact wording you want to examine. The report shows what the content says, what raises questions, and where to check next.
        </p>
        <CheckForm />
      </section>
      <CheckSide />
    </div>
  );
}
