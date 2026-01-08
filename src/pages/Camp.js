import { Tent } from 'lucide-react';

const Camp = () => {
  return (
    <div className="p-8">
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <div className="flex items-center gap-4 mb-6">
          <div className="p-3 bg-green-100 text-green-600 rounded-lg">
            <Tent className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Camp Management</h1>
        </div>
        <p className="text-gray-600 text-lg">
          Welcome to the Camp Management module. Here you can organize camps, manage registrations, and track resources.
        </p>
        <div className="mt-8 p-4 bg-gray-50 rounded-xl border border-dashed border-gray-300 text-center text-gray-400">
          Module Content Goes Here
        </div>
      </div>
    </div>
  );
};

export default Camp;
