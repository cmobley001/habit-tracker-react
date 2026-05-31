export default function Header() {
  return (
    <header>
      <div className='flex flex-col gap-1'>
        <h1 className='text-3xl font-bold'>Habit Tracker</h1>
        <span className='text-zinc-400 text-sm'>1 / 1 today</span>
      </div>
      <div></div>
    </header>
  );
}
