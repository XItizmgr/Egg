import { StepCard, UseCard } from "../components/StepCard";

export function Home() {
  return (
    <main className="min-h-screen px-6 pb-20 pt-12 md:px-12">
      <section className="mx-auto grid max-w-6xl items-center gap-8 rounded-lg border border-(--border-color) bg-(--surface-color) px-6 py-10 md:grid-cols-2 md:gap-12 md:px-12 md:py-14">
        <div className="max-w-xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-(--accent-color)">
            Your memories, Buried in time
          </p>
          <h1 className="text-3xl font-bold leading-tight md:text-4xl">
            Welcome to your <span className="block text-(--accent-color)">Cursed Farm.</span>
          </h1>
          <p className="mt-5 max-w-lg leading-7 text-neutral-700">
            Egg is a digital memory holder where you can save your favorite moments for your future self or someone you love.
            For hallowen special u can send anonymous email to your friend.hehe
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a href="#section-3" className="inline-block bg-(--accent-color) px-4 py-2 text-sm font-medium text-white">Learn more</a>
            <span className="text-sm text-neutral-600">Send a Buried moment.</span>
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <svg role="img" aria-label="An illustrated golden egg with a young green sprout" viewBox="0 0 360 340" className="h-auto w-full max-w-sm">
            <circle cx="180" cy="170" r="132" fill="none" stroke="#dce5d5" strokeDasharray="3 8" strokeWidth="1.5" />
            <circle cx="180" cy="170" r="112" fill="#e7eee1" />
            <path d="M180 49c-47 0-81 76-81 141 0 55 34 94 81 94s81-39 81-94c0-65-34-141-81-141Z" fill="var(--egg-color)" stroke="var(--egg-line-color)" strokeWidth="3" />
            <path d="M142 104c-12 22-20 52-20 77" fill="none" stroke="#fff9e9" strokeLinecap="round" strokeWidth="10" />
            <path d="M180 58c0-9-5-14-12-19m12 19c0-13 8-18 17-22" fill="none" stroke="var(--accent-color)" strokeLinecap="round" strokeWidth="4" />
            <path d="M168 42c-15 0-21-10-21-17 13-2 23 5 21 17Zm19-9c2-14 12-20 21-19 0 13-9 20-21 19Z" fill="var(--accent-color)" />
            <circle cx="80" cy="116" r="4" fill="var(--egg-line-color)" />
            <circle cx="278" cy="219" r="4" fill="var(--accent-color)" />
            <path d="m76 236 11-8 11 8" fill="none" stroke="var(--accent-color)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-6xl rounded-lg bg-(--surface-color) px-6 py-10 md:mt-14 md:px-10 md:py-14">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-(--accent-color)">How egg works</p>
            <h2 className="mt-3 text-2xl font-bold leading-tight md:text-3xl">
              Buried a memory
              <br />
              let time do the rest
            </h2>
            <p className="mt-4 leading-7">Some memory are meant to be Share . Egg gives them a Perfect solution  </p>
          </div>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            <StepCard step="1" title="Plant a memory" description="Write a message, add your favorite photos, or save a moment you want to remember later" />
            <StepCard step="2" title="Seal your egg and rediscover" description="Choose when you want your memory to return. Once planted, your Egg stays sealed  and after certain time rediscover it" />
            <StepCard step="3" title="Anonymous Email" description="Send your friend ,love one or anyone annonymous email.<scare themmm>" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl py-12 md:py-16" id="section-3">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-(--accent-color)">Made for moments</p>
            <h2 className="mt-3 text-2xl font-bold leading-tight md:text-3xl">
              What will you<span className="text-(--accent-color)"> plant ?</span>
            </h2>
            <p className="mt-4 leading-7 text-neutral-700">
              From a message to your future self to a collection of memories shared with someone you loved ,every egg can hold a story worth coming back
            </p>
          </div>
          <div className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            <UseCard step="1" title="A letter to your future self" description="Write down what you're feeling today and let your future descover it months or years from now" />
            <UseCard step="2" title="Something for someonee you love" description="Create a memory filled with messages , photos, and moments for someone special " />
            <UseCard step="3" title="Remember a milestone" description="Capture the moment u want to remember as u complete your milestone" />
            <UseCard step="4" title="A collection of moments" description="Having a collection of photo u want to see in future" />
            <UseCard step="5" title="A future celebration" description="Plant an egg today and let the egg celebrate your birthday aniversary and another meaning full day " />
            <UseCard step="6" title="Anything" description="Add anything you want to preserver for your future self" />
          </div>
        </div>
      </section>
    </main>
  );
}
