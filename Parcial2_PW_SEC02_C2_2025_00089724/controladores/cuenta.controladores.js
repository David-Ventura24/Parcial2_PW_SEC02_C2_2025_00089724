const cuentas = [
  {
    "_id": "68fafd0b8505e940fc476755",
    "isActive": true,
    "picture": "https://picsum.photos/200/300?random=0",
    "balance": 4131,
    "client": "Alejandra Maria ",
    "gender": "female"
  },
  {
    "_id": "68fafd0b9b207f2caa6c868d",
    "isActive": false,
    "picture": "https://picsum.photos/200/300?random=1",
    "balance": 1881,
    "client": "Maria Castañeda",
    "gender": "female"
  },
  {
    "_id": "68fafd0b920be898493f6248",
    "isActive": false,
    "picture": "https://picsum.photos/200/300?random=2",
    "balance": 3341,
    "client": "Myrna Garza",
    "gender": "female"
  },
  {
    "_id": "68fafd0b8a77c4f4ec88f74c",
    "isActive": true,
    "picture": "https://picsum.photos/200/300?random=3",
    "balance": 2931,
    "client": "Andrea Henson",
    "gender": "female"
  },
  {
    "_id": "68fafd0b970ec8ac505567e1",
    "isActive": false,
    "picture": "https://picsum.photos/200/300?random=4",
    "balance": 1018,
    "client": "Evelyn Herman",
    "gender": "female"
  },
  {
    "_id": "68fafd0bc490ca703a568b66",
    "isActive": false,
    "picture": "https://picsum.photos/200/300?random=5",
    "balance": 762,
    "client": "Baker Velazquez",
    "gender": "male"
  },
  {
    "_id": "68fafd0bc208f3d75902f4d6",
    "isActive": false,
    "picture": "https://picsum.photos/200/300?random=6",
    "balance": 1012,
    "client": "Fitzpatrick Rutledge",
    "gender": "male"
  },
  {
    "_id": "68fafd0bff2965f3c8ef15ee",
    "isActive": true,
    "picture": "https://picsum.photos/200/300?random=7",
    "balance": 4410,
    "client": "Chaney Cameron",
    "gender": "male"
  },
  {
    "_id": "68fafd0be861d2ba8c8bebed",
    "isActive": false,
    "picture": "https://picsum.photos/200/300?random=8",
    "balance": 3915,
    "client": "Wheeler English",
    "gender": "male"
  },
  {
    "_id": "68fafd0b2bd5466de3fdbcbc",
    "isActive": true,
    "picture": "https://picsum.photos/200/300?random=9",
    "balance": 2903,
    "client": "Guadalupe Buckner",
    "gender": "female"
  },
  {
    "_id": "68fafd0bbd0791311b70017f",
    "isActive": false,
    "picture": "https://picsum.photos/200/300?random=10",
    "balance": 686,
    "client": "Helga Mendez",
    "gender": "female"
  },
  {
    "_id": "68fafd0bc592c4a3451a156f",
    "isActive": true,
    "picture": "https://picsum.photos/200/300?random=11",
    "balance": 1637,
    "client": "Sargent Mccall",
    "gender": "male"
  },
  {
    "_id": "68fafd0bba8ef020d1044d9e",
    "isActive": false,
    "picture": "https://picsum.photos/200/300?random=12",
    "balance": 3487,
    "client": "Angelita Pate",
    "gender": "female"
  }
];

const handleCuentasRequest = (req, res) => {
  const { queryParam } = req.query;

  if (queryParam) {
    const resultados = cuentas.filter(c =>
      c._id === queryParam ||
      c.client.toLowerCase().includes(queryParam.toLowerCase()) ||
      c.gender.toLowerCase() === queryParam.toLowerCase()
    );

    if (resultados.length === 0) {
      return res.json({ finded: false });
    }
    if (resultados.length === 1) {
      return res.json({ finded: true, account: resultados[0] });
    }
    return res.json({ finded: true, data: resultados });
  }

  return res.json({
    count: cuentas.length,
    data: cuentas
  });
};

const getCuentaById = (req, res) => {
  const { id } = req.params;
  const cuenta = cuentas.find(c => c._id === id); 
  if (cuenta) {
    return res.json({ finded: true, account: cuenta });
  }
  return res.json({ finded: false });
};

const getTotalBalance = (req, res) => {
  const activas = cuentas.filter(c => c.isActive);
  if (activas.length === 0) {
    return res.json({ status: false });
  }
  const total = activas.reduce((sum, c) => sum + c.balance, 0);
  return res.json({ status: true, accountBalance: "$" + total });
};

module.exports = {
  handleCuentasRequest,
  getCuentaById,
  getTotalBalance
};