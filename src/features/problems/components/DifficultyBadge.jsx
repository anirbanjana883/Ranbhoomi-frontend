const DifficultyBadge = ({
  difficulty
}) => {
  let colorClasses = '';
  switch (difficulty) {
    case 'Easy':
      colorClasses = 'bg-green-900/20 text-green-400 border-green-600/50 ';
      break;
    case 'Medium':
      colorClasses = 'bg-yellow-900/20 text-yellow-400 border-yellow-600/50 ';
      break;
    case 'Hard':
      colorClasses = 'bg-orange-900/20 text-orange-400 border-orange-600/50 ';
      break;
    case 'Super Hard':
      colorClasses = 'bg-purple-900/20 text-purple-400 border-purple-600/50 ';
      break;
    default:
      colorClasses = "bg-zinc-800 text-zinc-400 border-zinc-600";
  }
  return <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold border ${colorClasses}`}>
      {difficulty}
    </span>;
};
export default DifficultyBadge;
