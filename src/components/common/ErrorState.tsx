function ErrorState() {
  return (
    <div className="bg-white rounded-3xl shadow-md p-12 text-center">
      <h2 className="text-4xl font-bold text-red-500">Something Went Wrong</h2>

      <p className="text-gray-500 mt-4 text-lg">Please try again later.</p>
    </div>
  );
}

export default ErrorState;
