function About() {
  return (
    <section className='mx-auto max-w-6xl space-y-12'>
      <div className='max-w-3xl space-y-5'>
        <p className='text-sm font-bold uppercase tracking-[0.2em] text-indigo-500 dark:text-blue-400'>
          About the app
        </p>
        <h1 className='text-4xl font-black tracking-tight sm:text-6xl'>
          Find something worth watching.
        </h1>
        <p className='text-lg leading-8 text-slate-600 dark:text-slate-300 sm:text-xl'>
          Movie Explorer brings popular movies, series, trailers, cast details,
          and helpful recommendations together in one easy-to-browse place.
        </p>
      </div>

      <div className='grid gap-4 sm:grid-cols-3'>
        <div className='rounded-2xl bg-indigo-500 p-6 text-white shadow-lg'>
          <p className='text-4xl font-black'>01</p>
          <h2 className='mt-4 text-xl font-bold'>Browse freely</h2>
          <p className='mt-2 text-indigo-100'>
            Explore trending titles without needing an account.
          </p>
        </div>
        <div className='rounded-2xl bg-slate-100 p-6 shadow-lg dark:bg-slate-900'>
          <p className='text-4xl font-black text-indigo-500'>02</p>
          <h2 className='mt-4 text-xl font-bold'>Search smarter</h2>
          <p className='mt-2 text-slate-600 dark:text-slate-300'>
            Search across movies, series, and the people behind them.
          </p>
        </div>
        <div className='rounded-2xl bg-slate-100 p-6 shadow-lg dark:bg-slate-900'>
          <p className='text-4xl font-black text-indigo-500'>03</p>
          <h2 className='mt-4 text-xl font-bold'>Go deeper</h2>
          <p className='mt-2 text-slate-600 dark:text-slate-300'>
            Follow cast links, watch trailers, and discover related titles.
          </p>
        </div>
      </div>

      <div className='grid gap-8 border-t border-slate-200 pt-8 dark:border-slate-800 md:grid-cols-[1fr_2fr]'>
        <h2 className='text-3xl font-black'>Built for curiosity</h2>
        <p className='max-w-3xl leading-8 text-slate-600 dark:text-slate-300'>
          Whether you know exactly what you want to watch or are only looking
          for a promising face on a poster, Movie Explorer gives you a quick
          path from discovery to details. It uses The Movie Database to keep
          titles, credits, ratings, and images current.
        </p>
      </div>
    </section>
  );
}

export default About;
