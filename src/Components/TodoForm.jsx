import React, { useState, useEffect } from "react";
import AppButton from "../Components/Buttons";
import { kategoriler } from "../data/kategoriler";

const TodoForm = ({ urunEkle, urunGuncelle, duzenlenenUrun }) => {
  const [giris, setGiris] = useState({
    ad: "",
    kategori: "",
    foto: null,
    fiyat: "",
  });

  const [preview, setPreview] = useState(null);

  // Edit modunda formu doldur
  useEffect(() => {
    if (duzenlenenUrun) {
      setGiris({
        ad: duzenlenenUrun.ad,
        kategori: duzenlenenUrun.kategori,
        foto: duzenlenenUrun.fotoUrl,
        fiyat: duzenlenenUrun.fiyat,
      });
      setPreview(duzenlenenUrun.fotoUrl);
    }
  }, [duzenlenenUrun]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setGiris({ ...giris, [name]: value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setGiris({ ...giris, foto: reader.result });
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!giris.ad || !giris.kategori) return;

    if (duzenlenenUrun) {
      // UPDATE
      urunGuncelle({
        id: duzenlenenUrun.id,
        ad: giris.ad,
        kategori: giris.kategori,
        fotoUrl: giris.foto,
        fiyat: giris.fiyat,
      });
    } else {
      // CREATE
      const yeniUrun = {
        id: Date.now(),
        ad: giris.ad,
        kategori: giris.kategori,
        fotoUrl: giris.foto,
        fiyat: giris.fiyat,
      };
      urunEkle(yeniUrun);
    }

    // Formu temizle
    setGiris({ ad: "", kategori: "", foto: null, fiyat: "" });
    setPreview(null);
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-12">
          <div className="card shadow p-4 mb-4">
            <h4 className="card-title text-center mb-3">
              {duzenlenenUrun ? "Ürün Güncelle" : "Ürün Ekle"}
            </h4>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <input
                  type="text"
                  name="ad"
                  className="form-control"
                  placeholder="Ürün Adı"
                  value={giris.ad}
                  onChange={handleInputChange}
                />
              </div>

              <div className="mb-3">
                <select
                  name="kategori"
                  className="form-control"
                  value={giris.kategori}
                  onChange={handleInputChange}
                >
                  <option value="">Kategori Seç</option>
                  {kategoriler.map((kat) => (
                    <option key={kat} value={kat}>
                      {kat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <input
                  type="file"
                  className="form-control"
                  onChange={handleFileChange}
                />

                {preview && (
                  <img
                    src={preview}
                    alt="Önizleme"
                    className="mt-2"
                    style={{
                      width: "100px",
                      height: "100px",
                      objectFit: "cover",
                      borderRadius: "5px",
                    }}
                  />
                )}

                <input
                  type="number"
                  name="fiyat"
                  className="form-control mt-3"
                  placeholder="Ürün Fiyatı"
                  value={giris.fiyat}
                  onChange={handleInputChange}
                />
              </div>

              <AppButton type="submit">
                {duzenlenenUrun ? "Güncelle" : "Ekle"}
              </AppButton>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TodoForm;