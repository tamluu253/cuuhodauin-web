import React from 'react';

export default function SchemaOrg() {
  const graphSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://www.cuuhodauin.com/#website",
        "url": "https://www.cuuhodauin.com",
        "name": "VNPIS Lab — Cứu Hộ Đầu In Kỹ Thuật Số",
        "description": "Trung tâm cứu hộ, phục hồi Nozzle 4K và đo trở kháng Piezo đầu in phun công nghiệp số 1 Việt Nam.",
        "inLanguage": "vi",
        "publisher": {
          "@id": "https://www.cuuhodauin.com/#organization"
        },
        "potentialAction": {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": "https://www.cuuhodauin.com/kien-thuc?q={search_term_string}"
          },
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": "https://www.cuuhodauin.com/#organization",
        "name": "VNPIS Lab - Trung tâm Cứu hộ & Phục hồi Đầu in Kỹ thuật số",
        "alternateName": ["VNPIS Lab Cứu Hộ Đầu In", "Trung Tâm Cứu Hộ Đầu In VNPIS", "cuuhodauin.com"],
        "legalName": "CÔNG TY TNHH VNPIS",
        "taxID": "0318266611",
        "image": "https://www.cuuhodauin.com/images/og-vnpis-lab.jpg",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.cuuhodauin.com/vnpis-logo.png"
        },
        "url": "https://www.cuuhodauin.com",
        "telephone": "+84987453866",
        "email": "info@vnpis.com",
        "priceRange": "$$",
        "currenciesAccepted": "VND",
        "paymentAccepted": "Tiền mặt, Chuyển khoản ngân hàng, Xuất hóa đơn VAT",
        "areaServed": [
          { "@type": "Country", "name": "Việt Nam" },
          { "@type": "AdministrativeArea", "name": "TP. Hồ Chí Minh" },
          { "@type": "AdministrativeArea", "name": "Hà Nội" },
          { "@type": "AdministrativeArea", "name": "Bình Dương" },
          { "@type": "AdministrativeArea", "name": "Đồng Nai" },
          { "@type": "AdministrativeArea", "name": "Long An" },
          { "@type": "AdministrativeArea", "name": "Bắc Ninh" }
        ],
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "62 Trần Thị Nơi, Phường Chánh Hưng",
          "addressLocality": "TP. Hồ Chí Minh",
          "addressRegion": "TP. Hồ Chí Minh",
          "postalCode": "700000",
          "addressCountry": "VN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 10.7412,
          "longitude": 106.6715
        },
        "hasMap": "https://www.google.com/maps/search/?api=1&query=PMQG%2BVM+Ch%C3%A1nh+H%C6%B0ng,+H%E1%BB%93+Ch%C3%AD+Minh,+Vi%E1%BB%87t+Nam",
        "description": "VNPIS Lab chuyên cứu hộ, soi Nozzle 4K, đo trở kháng Piezo và phục hồi đầu in phun công nghiệp Ricoh Gen5/Gen6, Kyocera KJ4A, Konica 1024i, Epson I3200, CIJ & TIJ với cam kết No Cure - No Pay.",
        "sameAs": [
          "https://zalo.me/0987453866",
          "https://www.inanvnpis.com"
        ],
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            "opens": "08:00",
            "closes": "18:00"
          }
        ],
        "knowsAbout": [
          "Cứu hộ đầu in phun công nghiệp",
          "Phục hồi đầu in Ricoh Gen5 MH5420 MH5440",
          "Phục hồi đầu in Ricoh Gen6 MH5320 MH5340",
          "Sửa chữa đầu in Kyocera KJ4A KJ4B",
          "Cứu hộ đầu in Konica Minolta KM1024i KM1024",
          "Phục hồi đầu in Epson I3200 DX5 XP600",
          "Thông béc Sapphire máy in date CIJ Videojet Domino",
          "Phục hồi hộp mực nhiệt TIJ HP45",
          "Sục rửa siêu âm màng Piezo 28kHz 40kHz áp âm",
          "Chẩn đoán hiển vi Nozzle 4K 1000x"
        ]
      },
      {
        "@type": "Service",
        "@id": "https://www.cuuhodauin.com/#service-cuu-ho-dau-in",
        "name": "Dịch vụ Cứu hộ & Phục hồi Đầu in Phun Công Nghiệp",
        "provider": { "@id": "https://www.cuuhodauin.com/#organization" },
        "serviceType": "Cứu hộ & Phục hồi đầu in",
        "description": "Phục hồi 90%-98% hiệu suất các dòng đầu in công nghiệp Ricoh Gen5/6, Kyocera KJ4A, Konica 1024i, Epson I3200, máy in date CIJ & TIJ. Cam kết No Cure - No Pay.",
        "termsOfService": "Cam kết No Cure - No Pay: Không phục hồi được tia in, không thu phí dịch vụ."
      },
      {
        "@type": "Service",
        "@id": "https://www.cuuhodauin.com/#service-soi-nozzle-4k",
        "name": "Chẩn đoán Soi Nozzle 4K & Đo Trở Kháng Piezo",
        "provider": { "@id": "https://www.cuuhodauin.com/#organization" },
        "serviceType": "Chẩn đoán kiểm định đầu in",
        "description": "Kiểm tra phóng đại 1000x bề mặt béc phun Nozzle, đo điện trở và điện dung (nF) buồng thạch anh Piezo nhằm chẩn đoán chính xác nguyên nhân lỗi trước khi phục hồi."
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graphSchema) }}
    />
  );
}
