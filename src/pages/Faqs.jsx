function Faqs() {
  const questions = [
    {
      question: 'Where does the movie information come from?',
      answer:
        'Movie Explorer uses The Movie Database API for titles, ratings, images, cast information, and related content.',
    },
    {
      question: 'Can I search for actors and other cast members?',
      answer:
        'Yes. Use the search button in the navigation bar to search for movies, series, or people. Person results open a cast profile with biography and film credits.',
    },
    {
      question: 'Can I watch a movie or series here?',
      answer:
        'The app provides discovery information and available trailers. It does not host full movies or series.',
    },
    {
      question: 'Why is some information missing?',
      answer:
        'Some titles do not have a trailer, poster, biography, or complete cast listing available from the source database. The page will show a fallback message when that happens.',
    },
    {
      question: 'Does the site work on mobile devices?',
      answer:
        'Yes. The navigation, search flow, movie cards, and detail pages are designed to adapt to smaller screens.',
    },
  ];

  return (
    <section className='mx-auto max-w-4xl space-y-10'>
      <div className='max-w-2xl space-y-4'>
        <p className='text-sm font-bold uppercase tracking-[0.2em] text-indigo-500 dark:text-blue-400'>
          Help center
        </p>
        <h1 className='text-4xl font-black tracking-tight sm:text-6xl'>
          Frequently asked questions
        </h1>
        <p className='text-lg leading-8 text-slate-600 dark:text-slate-300'>
          A few quick answers about searching, discovering, and using Movie
          Explorer.
        </p>
      </div>

      <div className='space-y-3'>
        {questions.map(({ question, answer }) => (
          <details
            key={question}
            className='group rounded-2xl bg-slate-100 p-5 shadow-md dark:bg-slate-900'
          >
            <summary className='cursor-pointer list-none pr-8 text-lg font-bold marker:hidden group-open:text-indigo-500'>
              {question}
            </summary>
            <p className='mt-4 max-w-3xl leading-7 text-slate-600 dark:text-slate-300'>
              {answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default Faqs;
