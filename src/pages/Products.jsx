import { useState, useMemo, useCallback } from "react";
// import { useContext } from "react";
// import { ProductContext } from "../context/ProductContext";
import Table from "../components/Table";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { usePagination } from "../hooks/usePagination";
import { useRecoilState } from "recoil";
import { productAtom } from "../recoil/productAtom";

export default function Products() {
  // const { products, dispatch } = useContext(ProductContext);
  const [products, setProducts] = useRecoilState(productAtom);
  const [search, setSearch] = useState("");
  const [editItem, setEditItem] = useState(null);
  const [preview, setPreview] = useState(null);

  const schema = Yup.object({
    name: Yup.string().required("Name required"),
    price: Yup.number()
      .typeError("Price must be a number")
      .required("Price required"),
    image: editItem ? Yup.mixed().nullable() : Yup.mixed().required("Image required"),
  });

  const handleSearch = useCallback((e) => setSearch(e.target.value), []);

  const handleImageChange = (e, setFieldValue) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      setFieldValue("image", file);
    }
  };

  const onSubmit = (values, { resetForm }) => {
    const productData = {
      id: editItem ? editItem.id : Date.now(),
      name: values.name,
      price: values.price,
      image: preview || editItem?.image,
    };
    if (editItem) {
      // dispatch({ type: "UPDATE", payload: productData });
      setProducts((prev) => 
        prev.map((p) => 
          p.id === editItem.id ? productData : p
        )
      )
    } else {
      // dispatch({ type: "ADD", payload: productData });
      setProducts((prev) => [...prev, productData]);
    }
    resetForm();
    setEditItem(null);
    setPreview(null);
  };

  const filtered = useMemo(() => {
    return products.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  const { currentData, currentPage, totalPages, next, prev } =
    usePagination(filtered, 5);

  return (
    <div className="space-y-6 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search Product"
        value={search}
        onChange={handleSearch}
        className="border p-2 w-full rounded dark:bg-gray-800 dark:text-gray-100"
      />

      {/* FORM */}
      <Formik
        initialValues={
          editItem
            ? { name: editItem.name, price: editItem.price, image: null }
            : { name: "", price: "", image: null }
        }
        validationSchema={schema}
        onSubmit={onSubmit}
        enableReinitialize
      >
        {({ setFieldValue, errors, touched }) => (
          <Form className="space-y-4 bg-white dark:bg-gray-800 p-4 rounded shadow-md">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 flex flex-col">
                <Field
                  name="name"
                  placeholder="Product Name"
                  className="border p-2 w-full rounded dark:bg-gray-700 dark:text-gray-100"
                />
                <ErrorMessage
                  name="name"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>
              <div className="flex-1 flex flex-col">
                <Field
                  name="price"
                  placeholder="Price"
                  type="number"
                  className="border p-2 w-full rounded dark:bg-gray-700 dark:text-gray-100"
                />
                <ErrorMessage
                  name="price"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageChange(e, setFieldValue)}
                className="border p-2 rounded dark:bg-gray-700 dark:text-gray-100 w-full md:w-auto"
              />

              {(preview || editItem?.image) && (
                <img
                  src={preview || editItem.image}
                  alt="preview"
                  className="w-24 h-24 object-cover rounded mt-2 md:mt-0"
                />
              )}
            </div>
            {errors.image && touched.image && (
              <div className="text-red-500 text-sm">{errors.image}</div>
            )}

            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 w-full md:w-auto"
            >
              {editItem ? "Update Product" : "Add Product"}
            </button>
          </Form>
        )}
      </Formik>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <Table
          data={currentData}
          onEdit={(item) => {
            setEditItem(item);
            setPreview(item.image);
          }}
          onDelete={(id) => 
            // dispatch({ type: "DELETE", id })
            setProducts((prev) => 
              prev.filter((p) => p.id !== id)
            )
          }
        />
      </div>

      {/* PAGINATION */}
      <div className="flex flex-col sm:flex-row justify-between items-center mt-4 gap-2">
        <button
          onClick={prev}
          disabled={currentPage === 1}
          className="px-3 py-1 bg-gray-300 dark:bg-gray-700 rounded disabled:opacity-50 w-full sm:w-auto"
        >
          Prev
        </button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={next}
          disabled={currentPage === totalPages}
          className="px-3 py-1 bg-gray-300 dark:bg-gray-700 rounded disabled:opacity-50 w-full sm:w-auto"
        >
          Next
        </button>
      </div>
    </div>
  );
}
