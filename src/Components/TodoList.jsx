import React from "react";
import "./UrunList.css";

const UrunList = ({ urunler, urunSil, urunDuzenle }) => {
  return (
    <div className="container mt-5">
      <h4 className="card-title text-center mb-3">Ürün Listesi</h4>
      <div className="row">
        {urunler.length === 0 && (
          <div className="col-12 text-center">
            <p>Henüz ürün yok</p>
          </div>
        )}
        {urunler.map((urun) => (
          <div key={urun.id} className="col-lg-3 col-md-4 col-12 mb-4">
            <div className="card card-custom p-2">
              {urun.fotoUrl && (
                <>
                  <img
                    src={urun.fotoUrl}
                    alt={urun.ad}
                    className="card-img-top"
                    data-bs-toggle="modal"
                    data-bs-target={`#modal-${urun.id}`} 
                    style={{ cursor: "pointer" }}
                  />
                  <div
                    className="modal fade"
                    id={`modal-${urun.id}`}
                    tabIndex="-1"
                    aria-hidden="true"
                  >
                    <div className="modal-dialog modal-dialog-centered modal-lg">
                      <div className="modal-content bg-transparent border-0">
                        <img
                          src={urun.fotoUrl}
                          alt={urun.ad}
                          className="img-fluid rounded"
                          style={{ width: "100%" }}
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}
              <div className="card-body d-flex flex-column flex-fill">
                <h5 className="card-title">{urun.ad}</h5>
                <p className="text-muted">{urun.kategori}</p>
                <p className="text-muted">{urun.fiyat} TL</p>
                <div className="mt-auto d-flex gap-2">
                  <button
                    className="btn btn-warning btn-sm flex-fill"
                    onClick={() => urunDuzenle(urun)}
                  >
                    Düzenle
                  </button>
                  <button
                    className="btn btn-danger btn-sm flex-fill"
                    onClick={() => urunSil(urun.id)}
                  >
                    Sil
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UrunList;
