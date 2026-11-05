import Image from "next/image";
import NameGrid from "@/components/NameGrid";
import Question from "@/components/Question";
import TimingMarks from "@/components/TimingMarks";

export default function Home() {
  return (
    <>
      <TimingMarks />
      <main className="sheet">
        <header className="form-head">
          <div className="form-title">
            <span>Answer sheet</span>
            <span>Use a No. 2 pencil. Try it on the grid.</span>
          </div>
          <div className="fields">
            <dl>
              <div className="field">
                <dt>Name</dt>
                <dd className="pencil">Deepak Kadur</dd>
              </div>
              <div className="field">
                <dt>Current role</dt>
                <dd className="pencil">Software Engineer II, Agentic AI · Zebra Technologies</dd>
              </div>
              <div className="field">
                <dt>Founding engineer</dt>
                <dd className="pencil">
                  <a href="https://whiz.study">whiz.study</a> · 100,000+ users
                </dd>
              </div>
              <div className="field">
                <dt>School</dt>
                <dd className="pencil">Stony Brook University · CS + Business Management · 3.91 GPA</dd>
              </div>
            </dl>
            <Image
              className="id-photo"
              src="/me.jpg"
              alt="Deepak Kadur in Stony Brook University graduation regalia"
              width={880}
              height={1100}
              priority
              sizes="(min-width: 768px) 148px, 96px"
            />
          </div>
        </header>

        <NameGrid />
        <Question />

        <footer className="end">
          <p className="end-note">End of test. Put your pencil down.</p>
          <a className="end-email" href="mailto:dkadur7@outlook.com">
            dkadur7@outlook.com
          </a>
          <nav aria-label="Elsewhere">
            <a href="https://linkedin.com/in/deepak-kadur">LinkedIn</a>
            <a href="https://github.com/dkadur">GitHub</a>
            <a href="https://whiz.study">whiz.study</a>
          </nav>
        </footer>
      </main>
    </>
  );
}
