export default function Table({ data, onEdit, onDelete }) {
    
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse border border-gray-300 dark:border-gray-700">
        <thead>
          <tr className="bg-gray-200 dark:bg-gray-700">
            <th className="p-2 text-left">Image</th>
            <th className="p-2 text-left">Name</th>
            <th className="p-2 text-left">Price / Email</th>
            <th className="p-2 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {
            data.length === 0 ?
            (
              <tr>
                <td colSpan="4" className="p-4 text-center">
                  No records found
                </td>
              </tr>
            ) :
            (
          
          data.map((row) => (
            <tr
              key={row.id}
              className="border-b dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <td className="p-2">
                {row.image ? (
                  <img
                    src={row.image}
                    alt={row.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                ) : (
                  "No Image"
                )}
              </td>
              <td className="p-2">{row.name}</td>
              <td className="p-2">{row.price || row.email}</td>
              <td className="p-2">
                <button
                  onClick={() => onEdit(row)}
                  className="mr-2 text-blue-500 hover:underline"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(row.id)}
                  className="text-red-500 hover:underline"
                >
                  Delete
                </button>
              </td>
            </tr>
          )))}
        </tbody>
      </table>
    </div>
  );
}
