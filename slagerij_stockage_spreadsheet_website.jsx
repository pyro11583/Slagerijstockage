// Vercel Ready Deployment
// Bestand: vercel.json

/*
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/"
    }
  ]
}
*/

// Installatie:
// npm install
// npm run dev
// npm run build

// Upload naar GitHub en deploy via Vercel.

export default function SlagerijSpreadsheet() {
  const React = window.React;
  const { useState, useMemo } = React;

  const [rows, setRows] = useState([
    {
      id: 1,
      product: 'Rundsvlees',
      category: 'Vlees',
      quantity: 25,
      price: 18.5,
    },
    {
      id: 2,
      product: 'Kippenfilet',
      category: 'Gevogelte',
      quantity: 40,
      price: 12,
    },
  ]);

  const addRow = () => {
    setRows([
      ...rows,
      {
        id: Date.now(),
        product: '',
        category: '',
        quantity: 0,
        price: 0,
      },
    ]);
  };

  const updateRow = (id, field, value) => {
    setRows(
      rows.map((row) =>
        row.id === id
          ? {
              ...row,
              [field]: field === 'quantity' || field === 'price'
                ? Number(value)
                : value,
            }
          : row
      )
    );
  };

  const deleteRow = (id) => {
    setRows(rows.filter((row) => row.id !== id));
  };

  const totalStock = useMemo(() => {
    return rows.reduce((sum, row) => sum + row.quantity, 0);
  }, [rows]);

  const totalValue = useMemo(() => {
    return rows
      .reduce((sum, row) => sum + row.quantity * row.price, 0)
      .toFixed(2);
  }, [rows]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-red-700">
              Slagerij Stockage Spreadsheet
            </h1>
            <p className="text-gray-600 mt-2">
              Voorraadbeheer met automatische berekeningen
            </p>
          </div>

          <button
            onClick={addRow}
            className="bg-red-700 hover:bg-red-800 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg"
          >
            + Nieuwe Rij
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-3xl shadow-lg p-6">
            <p className="text-gray-500">Totaal Producten</p>
            <h2 className="text-4xl font-bold text-red-700 mt-2">
              {rows.length}
            </h2>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-6">
            <p className="text-gray-500">Totale Stock (kg)</p>
            <h2 className="text-4xl font-bold text-green-700 mt-2">
              {totalStock}
            </h2>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-6">
            <p className="text-gray-500">Totale Waarde (€)</p>
            <h2 className="text-4xl font-bold text-blue-700 mt-2">
              € {totalValue}
            </h2>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead className="bg-red-700 text-white">
                <tr>
                  <th className="p-4 text-left">Product</th>
                  <th className="p-4 text-left">Categorie</th>
                  <th className="p-4 text-left">Aantal (kg)</th>
                  <th className="p-4 text-left">Prijs/kg (€)</th>
                  <th className="p-4 text-left">Totaal (€)</th>
                  <th className="p-4 text-left">Acties</th>
                </tr>
              </thead>

              <tbody>
                {rows.map((row) => (
                  <tr key={row.id} className="border-b hover:bg-gray-50">
                    <td className="p-4">
                      <input
                        type="text"
                        value={row.product}
                        onChange={(e) =>
                          updateRow(row.id, 'product', e.target.value)
                        }
                        className="w-full border rounded-xl p-2"
                        placeholder="Productnaam"
                      />
                    </td>

                    <td className="p-4">
                      <input
                        type="text"
                        value={row.category}
                        onChange={(e) =>
                          updateRow(row.id, 'category', e.target.value)
                        }
                        className="w-full border rounded-xl p-2"
                        placeholder="Categorie"
                      />
                    </td>

                    <td className="p-4">
                      <input
                        type="number"
                        value={row.quantity}
                        onChange={(e) =>
                          updateRow(row.id, 'quantity', e.target.value)
                        }
                        className="w-full border rounded-xl p-2"
                      />
                    </td>

                    <td className="p-4">
                      <input
                        type="number"
                        value={row.price}
                        onChange={(e) =>
                          updateRow(row.id, 'price', e.target.value)
                        }
                        className="w-full border rounded-xl p-2"
                      />
                    </td>

                    <td className="p-4 font-bold text-green-700">
                      € {(row.quantity * row.price).toFixed(2)}
                    </td>

                    <td className="p-4">
                      <button
                        onClick={() => deleteRow(row.id)}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl"
                      >
                        Verwijderen
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-3xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-red-700 mb-4">
            Spreadsheet Functies
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gray-100 rounded-2xl p-4">
              ✔ Automatische calculaties
            </div>

            <div className="bg-gray-100 rounded-2xl p-4">
              ✔ Productbeheer
            </div>

            <div className="bg-gray-100 rounded-2xl p-4">
              ✔ Live stock updates
            </div>

            <div className="bg-gray-100 rounded-2xl p-4">
              ✔ Spreadsheet layout
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
