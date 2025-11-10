function Button({ text, onClick, type = "submit" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition"
    >
      {text}
    </button>
  );
}

export default Button;
