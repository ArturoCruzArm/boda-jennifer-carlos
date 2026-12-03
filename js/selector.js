// Supabase: lo maneja js/selector-sb.js (code_version 3 + relojes por foto).
// El trigger reject_old_code_version descarta cualquier escritura sin ellos.

// ========================================
// GLOBAL VARIABLES - Boda Jennifer & Carlos
// ========================================
// Sesión del 15 de noviembre en el Templo Expiatorio (vestido del civil). Índice = número de toma - 7000.
// Boda del 28 de noviembre: misa y fiesta (IMG_4827–IMG_6130). Índice = número de toma.
// El índice histórico identifica la misma foto en localStorage y Supabase.
// Se conserva aunque se retire una toma o se sustituya por su versión editada.
const photoCatalog = [
  {
    "index": 49,
    "file": "img/IMG_7049_IA.webp"
  },
  {
    "index": 50,
    "file": "img/IMG_7050_IA.webp"
  },
  {
    "index": 51,
    "file": "img/IMG_7051_CORREGIDA.webp"
  },
  {
    "index": 52,
    "file": "img/IMG_7052_CORREGIDA.webp"
  },
  {
    "index": 53,
    "file": "img/IMG_7053_CORREGIDA.webp"
  },
  {
    "index": 54,
    "file": "img/IMG_7054_EDITADA.webp"
  },
  {
    "index": 55,
    "file": "img/IMG_7055_CORREGIDA.webp"
  },
  {
    "index": 56,
    "file": "img/IMG_7056_IA.webp"
  },
  {
    "index": 57,
    "file": "img/IMG_7057_CORREGIDA.webp"
  },
  {
    "index": 58,
    "file": "img/IMG_7058_EDITADA.webp"
  },
  {
    "index": 59,
    "file": "img/IMG_7059_CORREGIDA.webp"
  },
  {
    "index": 60,
    "file": "img/IMG_7060_CORREGIDA.webp"
  },
  {
    "index": 61,
    "file": "img/IMG_7061_EDITADA.webp"
  },
  {
    "index": 62,
    "file": "img/IMG_7062_EDITADA.webp"
  },
  {
    "index": 63,
    "file": "img/IMG_7063_EDITADA.webp"
  },
  {
    "index": 64,
    "file": "img/IMG_7064_EDITADA.webp"
  },
  {
    "index": 65,
    "file": "img/IMG_7065_EDITADA.webp"
  },
  {
    "index": 66,
    "file": "img/IMG_7066_IA.webp"
  },
  {
    "index": 67,
    "file": "img/IMG_7067_IA.webp"
  },
  {
    "index": 68,
    "file": "img/IMG_7068_IA.webp"
  },
  {
    "index": 69,
    "file": "img/IMG_7069_IA.webp"
  },
  {
    "index": 70,
    "file": "img/IMG_7070_IA.webp"
  },
  {
    "index": 71,
    "file": "img/IMG_7071_IA.webp"
  },
  {
    "index": 72,
    "file": "img/IMG_7072_CORREGIDA.webp"
  },
  {
    "index": 73,
    "file": "img/IMG_7073_EDITADA.webp"
  },
  {
    "index": 74,
    "file": "img/IMG_7074_IA.webp"
  },
  {
    "index": 75,
    "file": "img/IMG_7075_IA.webp"
  },
  {
    "index": 76,
    "file": "img/IMG_7076_IA.webp"
  },
  {
    "index": 77,
    "file": "img/IMG_7077_CORREGIDA.webp"
  },
  {
    "index": 78,
    "file": "img/IMG_7078_CORREGIDA.webp"
  },
  {
    "index": 79,
    "file": "img/IMG_7079_IA.webp"
  },
  {
    "index": 80,
    "file": "img/IMG_7080_EDITADA.webp"
  },
  {
    "index": 81,
    "file": "img/IMG_7081_IA.webp"
  },
  {
    "index": 82,
    "file": "img/IMG_7082_CORREGIDA.webp"
  },
  {
    "index": 83,
    "file": "img/IMG_7083_IA.webp"
  },
  {
    "index": 84,
    "file": "img/IMG_7084_EDITADA.webp"
  },
  {
    "index": 85,
    "file": "img/IMG_7085_IA.webp"
  },
  {
    "index": 86,
    "file": "img/IMG_7086_CORREGIDA.webp"
  },
  {
    "index": 87,
    "file": "img/IMG_7087_EDITADA.webp"
  },
  {
    "index": 88,
    "file": "img/IMG_7088_IA.webp"
  },
  {
    "index": 89,
    "file": "img/IMG_7089_EDITADA.webp"
  },
  {
    "index": 90,
    "file": "img/IMG_7090_EDITADA.webp"
  },
  {
    "index": 91,
    "file": "img/IMG_7091_EDITADA.webp"
  },
  {
    "index": 92,
    "file": "img/IMG_7092_CORREGIDA.webp"
  },
  {
    "index": 93,
    "file": "img/IMG_7093_EDITADA.webp"
  },
  {
    "index": 4827,
    "file": "img/IMG_4827.webp"
  },
  {
    "index": 4828,
    "file": "img/IMG_4828.webp"
  },
  {
    "index": 4829,
    "file": "img/IMG_4829.webp"
  },
  {
    "index": 4830,
    "file": "img/IMG_4830.webp"
  },
  {
    "index": 4831,
    "file": "img/IMG_4831.webp"
  },
  {
    "index": 4832,
    "file": "img/IMG_4832.webp"
  },
  {
    "index": 4833,
    "file": "img/IMG_4833.webp"
  },
  {
    "index": 4834,
    "file": "img/IMG_4834.webp"
  },
  {
    "index": 4835,
    "file": "img/IMG_4835.webp"
  },
  {
    "index": 4836,
    "file": "img/IMG_4836.webp"
  },
  {
    "index": 4837,
    "file": "img/IMG_4837.webp"
  },
  {
    "index": 4838,
    "file": "img/IMG_4838.webp"
  },
  {
    "index": 4839,
    "file": "img/IMG_4839.webp"
  },
  {
    "index": 4840,
    "file": "img/IMG_4840.webp"
  },
  {
    "index": 4841,
    "file": "img/IMG_4841.webp"
  },
  {
    "index": 4842,
    "file": "img/IMG_4842.webp"
  },
  {
    "index": 4843,
    "file": "img/IMG_4843.webp"
  },
  {
    "index": 4844,
    "file": "img/IMG_4844.webp"
  },
  {
    "index": 4845,
    "file": "img/IMG_4845.webp"
  },
  {
    "index": 4846,
    "file": "img/IMG_4846.webp"
  },
  {
    "index": 4847,
    "file": "img/IMG_4847.webp"
  },
  {
    "index": 4848,
    "file": "img/IMG_4848.webp"
  },
  {
    "index": 4849,
    "file": "img/IMG_4849.webp"
  },
  {
    "index": 4850,
    "file": "img/IMG_4850.webp"
  },
  {
    "index": 4851,
    "file": "img/IMG_4851.webp"
  },
  {
    "index": 4852,
    "file": "img/IMG_4852.webp"
  },
  {
    "index": 4853,
    "file": "img/IMG_4853.webp"
  },
  {
    "index": 4854,
    "file": "img/IMG_4854.webp"
  },
  {
    "index": 4855,
    "file": "img/IMG_4855.webp"
  },
  {
    "index": 4856,
    "file": "img/IMG_4856.webp"
  },
  {
    "index": 4857,
    "file": "img/IMG_4857.webp"
  },
  {
    "index": 4858,
    "file": "img/IMG_4858.webp"
  },
  {
    "index": 4859,
    "file": "img/IMG_4859.webp"
  },
  {
    "index": 4860,
    "file": "img/IMG_4860.webp"
  },
  {
    "index": 4861,
    "file": "img/IMG_4861.webp"
  },
  {
    "index": 4862,
    "file": "img/IMG_4862.webp"
  },
  {
    "index": 4863,
    "file": "img/IMG_4863.webp"
  },
  {
    "index": 4864,
    "file": "img/IMG_4864.webp"
  },
  {
    "index": 4865,
    "file": "img/IMG_4865.webp"
  },
  {
    "index": 4866,
    "file": "img/IMG_4866.webp"
  },
  {
    "index": 4867,
    "file": "img/IMG_4867.webp"
  },
  {
    "index": 4868,
    "file": "img/IMG_4868.webp"
  },
  {
    "index": 4869,
    "file": "img/IMG_4869.webp"
  },
  {
    "index": 4870,
    "file": "img/IMG_4870.webp"
  },
  {
    "index": 4871,
    "file": "img/IMG_4871.webp"
  },
  {
    "index": 4872,
    "file": "img/IMG_4872.webp"
  },
  {
    "index": 4873,
    "file": "img/IMG_4873.webp"
  },
  {
    "index": 4874,
    "file": "img/IMG_4874.webp"
  },
  {
    "index": 4875,
    "file": "img/IMG_4875.webp"
  },
  {
    "index": 4876,
    "file": "img/IMG_4876.webp"
  },
  {
    "index": 4877,
    "file": "img/IMG_4877.webp"
  },
  {
    "index": 4878,
    "file": "img/IMG_4878.webp"
  },
  {
    "index": 4879,
    "file": "img/IMG_4879.webp"
  },
  {
    "index": 4880,
    "file": "img/IMG_4880.webp"
  },
  {
    "index": 4881,
    "file": "img/IMG_4881.webp"
  },
  {
    "index": 4882,
    "file": "img/IMG_4882.webp"
  },
  {
    "index": 4883,
    "file": "img/IMG_4883.webp"
  },
  {
    "index": 4884,
    "file": "img/IMG_4884.webp"
  },
  {
    "index": 4885,
    "file": "img/IMG_4885.webp"
  },
  {
    "index": 4886,
    "file": "img/IMG_4886.webp"
  },
  {
    "index": 4887,
    "file": "img/IMG_4887.webp"
  },
  {
    "index": 4888,
    "file": "img/IMG_4888.webp"
  },
  {
    "index": 4889,
    "file": "img/IMG_4889.webp"
  },
  {
    "index": 4890,
    "file": "img/IMG_4890.webp"
  },
  {
    "index": 4891,
    "file": "img/IMG_4891.webp"
  },
  {
    "index": 4892,
    "file": "img/IMG_4892.webp"
  },
  {
    "index": 4893,
    "file": "img/IMG_4893.webp"
  },
  {
    "index": 4894,
    "file": "img/IMG_4894.webp"
  },
  {
    "index": 4895,
    "file": "img/IMG_4895.webp"
  },
  {
    "index": 4896,
    "file": "img/IMG_4896.webp"
  },
  {
    "index": 4897,
    "file": "img/IMG_4897.webp"
  },
  {
    "index": 4898,
    "file": "img/IMG_4898.webp"
  },
  {
    "index": 4899,
    "file": "img/IMG_4899.webp"
  },
  {
    "index": 4900,
    "file": "img/IMG_4900.webp"
  },
  {
    "index": 4901,
    "file": "img/IMG_4901.webp"
  },
  {
    "index": 4902,
    "file": "img/IMG_4902.webp"
  },
  {
    "index": 4903,
    "file": "img/IMG_4903.webp"
  },
  {
    "index": 4904,
    "file": "img/IMG_4904.webp"
  },
  {
    "index": 4905,
    "file": "img/IMG_4905.webp"
  },
  {
    "index": 4906,
    "file": "img/IMG_4906.webp"
  },
  {
    "index": 4907,
    "file": "img/IMG_4907.webp"
  },
  {
    "index": 4908,
    "file": "img/IMG_4908.webp"
  },
  {
    "index": 4909,
    "file": "img/IMG_4909.webp"
  },
  {
    "index": 4910,
    "file": "img/IMG_4910.webp"
  },
  {
    "index": 4911,
    "file": "img/IMG_4911.webp"
  },
  {
    "index": 4912,
    "file": "img/IMG_4912.webp"
  },
  {
    "index": 4913,
    "file": "img/IMG_4913.webp"
  },
  {
    "index": 4914,
    "file": "img/IMG_4914.webp"
  },
  {
    "index": 4915,
    "file": "img/IMG_4915.webp"
  },
  {
    "index": 4916,
    "file": "img/IMG_4916.webp"
  },
  {
    "index": 4917,
    "file": "img/IMG_4917.webp"
  },
  {
    "index": 4918,
    "file": "img/IMG_4918.webp"
  },
  {
    "index": 4919,
    "file": "img/IMG_4919.webp"
  },
  {
    "index": 4920,
    "file": "img/IMG_4920.webp"
  },
  {
    "index": 4921,
    "file": "img/IMG_4921.webp"
  },
  {
    "index": 4922,
    "file": "img/IMG_4922.webp"
  },
  {
    "index": 4923,
    "file": "img/IMG_4923.webp"
  },
  {
    "index": 4924,
    "file": "img/IMG_4924.webp"
  },
  {
    "index": 4925,
    "file": "img/IMG_4925.webp"
  },
  {
    "index": 4926,
    "file": "img/IMG_4926.webp"
  },
  {
    "index": 4927,
    "file": "img/IMG_4927.webp"
  },
  {
    "index": 4928,
    "file": "img/IMG_4928.webp"
  },
  {
    "index": 4929,
    "file": "img/IMG_4929.webp"
  },
  {
    "index": 4930,
    "file": "img/IMG_4930.webp"
  },
  {
    "index": 4931,
    "file": "img/IMG_4931.webp"
  },
  {
    "index": 4932,
    "file": "img/IMG_4932.webp"
  },
  {
    "index": 4933,
    "file": "img/IMG_4933.webp"
  },
  {
    "index": 4934,
    "file": "img/IMG_4934.webp"
  },
  {
    "index": 4935,
    "file": "img/IMG_4935.webp"
  },
  {
    "index": 4936,
    "file": "img/IMG_4936.webp"
  },
  {
    "index": 4937,
    "file": "img/IMG_4937.webp"
  },
  {
    "index": 4938,
    "file": "img/IMG_4938.webp"
  },
  {
    "index": 4939,
    "file": "img/IMG_4939.webp"
  },
  {
    "index": 4940,
    "file": "img/IMG_4940.webp"
  },
  {
    "index": 4941,
    "file": "img/IMG_4941.webp"
  },
  {
    "index": 4942,
    "file": "img/IMG_4942.webp"
  },
  {
    "index": 4943,
    "file": "img/IMG_4943.webp"
  },
  {
    "index": 4944,
    "file": "img/IMG_4944.webp"
  },
  {
    "index": 4945,
    "file": "img/IMG_4945.webp"
  },
  {
    "index": 4946,
    "file": "img/IMG_4946.webp"
  },
  {
    "index": 4947,
    "file": "img/IMG_4947.webp"
  },
  {
    "index": 4948,
    "file": "img/IMG_4948.webp"
  },
  {
    "index": 4949,
    "file": "img/IMG_4949.webp"
  },
  {
    "index": 4950,
    "file": "img/IMG_4950.webp"
  },
  {
    "index": 4951,
    "file": "img/IMG_4951.webp"
  },
  {
    "index": 4952,
    "file": "img/IMG_4952.webp"
  },
  {
    "index": 4953,
    "file": "img/IMG_4953.webp"
  },
  {
    "index": 4954,
    "file": "img/IMG_4954.webp"
  },
  {
    "index": 4955,
    "file": "img/IMG_4955.webp"
  },
  {
    "index": 4956,
    "file": "img/IMG_4956.webp"
  },
  {
    "index": 4957,
    "file": "img/IMG_4957.webp"
  },
  {
    "index": 4958,
    "file": "img/IMG_4958.webp"
  },
  {
    "index": 4959,
    "file": "img/IMG_4959.webp"
  },
  {
    "index": 4960,
    "file": "img/IMG_4960.webp"
  },
  {
    "index": 4961,
    "file": "img/IMG_4961.webp"
  },
  {
    "index": 4962,
    "file": "img/IMG_4962.webp"
  },
  {
    "index": 4963,
    "file": "img/IMG_4963.webp"
  },
  {
    "index": 4964,
    "file": "img/IMG_4964.webp"
  },
  {
    "index": 4965,
    "file": "img/IMG_4965.webp"
  },
  {
    "index": 4966,
    "file": "img/IMG_4966.webp"
  },
  {
    "index": 4967,
    "file": "img/IMG_4967.webp"
  },
  {
    "index": 4968,
    "file": "img/IMG_4968.webp"
  },
  {
    "index": 4969,
    "file": "img/IMG_4969.webp"
  },
  {
    "index": 4970,
    "file": "img/IMG_4970.webp"
  },
  {
    "index": 4971,
    "file": "img/IMG_4971.webp"
  },
  {
    "index": 4972,
    "file": "img/IMG_4972.webp"
  },
  {
    "index": 4973,
    "file": "img/IMG_4973.webp"
  },
  {
    "index": 4974,
    "file": "img/IMG_4974.webp"
  },
  {
    "index": 4975,
    "file": "img/IMG_4975.webp"
  },
  {
    "index": 4976,
    "file": "img/IMG_4976.webp"
  },
  {
    "index": 4977,
    "file": "img/IMG_4977.webp"
  },
  {
    "index": 4978,
    "file": "img/IMG_4978.webp"
  },
  {
    "index": 4979,
    "file": "img/IMG_4979.webp"
  },
  {
    "index": 4980,
    "file": "img/IMG_4980.webp"
  },
  {
    "index": 4981,
    "file": "img/IMG_4981.webp"
  },
  {
    "index": 4982,
    "file": "img/IMG_4982.webp"
  },
  {
    "index": 4983,
    "file": "img/IMG_4983.webp"
  },
  {
    "index": 4984,
    "file": "img/IMG_4984.webp"
  },
  {
    "index": 4985,
    "file": "img/IMG_4985.webp"
  },
  {
    "index": 4986,
    "file": "img/IMG_4986.webp"
  },
  {
    "index": 4987,
    "file": "img/IMG_4987.webp"
  },
  {
    "index": 4988,
    "file": "img/IMG_4988.webp"
  },
  {
    "index": 4989,
    "file": "img/IMG_4989.webp"
  },
  {
    "index": 4990,
    "file": "img/IMG_4990.webp"
  },
  {
    "index": 4991,
    "file": "img/IMG_4991.webp"
  },
  {
    "index": 4992,
    "file": "img/IMG_4992.webp"
  },
  {
    "index": 4993,
    "file": "img/IMG_4993.webp"
  },
  {
    "index": 4994,
    "file": "img/IMG_4994.webp"
  },
  {
    "index": 4995,
    "file": "img/IMG_4995.webp"
  },
  {
    "index": 4996,
    "file": "img/IMG_4996.webp"
  },
  {
    "index": 4997,
    "file": "img/IMG_4997.webp"
  },
  {
    "index": 4998,
    "file": "img/IMG_4998.webp"
  },
  {
    "index": 4999,
    "file": "img/IMG_4999.webp"
  },
  {
    "index": 5000,
    "file": "img/IMG_5000.webp"
  },
  {
    "index": 5001,
    "file": "img/IMG_5001.webp"
  },
  {
    "index": 5002,
    "file": "img/IMG_5002.webp"
  },
  {
    "index": 5003,
    "file": "img/IMG_5003.webp"
  },
  {
    "index": 5004,
    "file": "img/IMG_5004.webp"
  },
  {
    "index": 5005,
    "file": "img/IMG_5005.webp"
  },
  {
    "index": 5006,
    "file": "img/IMG_5006.webp"
  },
  {
    "index": 5007,
    "file": "img/IMG_5007.webp"
  },
  {
    "index": 5008,
    "file": "img/IMG_5008.webp"
  },
  {
    "index": 5009,
    "file": "img/IMG_5009.webp"
  },
  {
    "index": 5010,
    "file": "img/IMG_5010.webp"
  },
  {
    "index": 5011,
    "file": "img/IMG_5011.webp"
  },
  {
    "index": 5012,
    "file": "img/IMG_5012.webp"
  },
  {
    "index": 5013,
    "file": "img/IMG_5013.webp"
  },
  {
    "index": 5014,
    "file": "img/IMG_5014.webp"
  },
  {
    "index": 5015,
    "file": "img/IMG_5015.webp"
  },
  {
    "index": 5016,
    "file": "img/IMG_5016.webp"
  },
  {
    "index": 5017,
    "file": "img/IMG_5017.webp"
  },
  {
    "index": 5018,
    "file": "img/IMG_5018.webp"
  },
  {
    "index": 5019,
    "file": "img/IMG_5019.webp"
  },
  {
    "index": 5020,
    "file": "img/IMG_5020.webp"
  },
  {
    "index": 5021,
    "file": "img/IMG_5021.webp"
  },
  {
    "index": 5022,
    "file": "img/IMG_5022.webp"
  },
  {
    "index": 5023,
    "file": "img/IMG_5023.webp"
  },
  {
    "index": 5024,
    "file": "img/IMG_5024.webp"
  },
  {
    "index": 5025,
    "file": "img/IMG_5025.webp"
  },
  {
    "index": 5026,
    "file": "img/IMG_5026.webp"
  },
  {
    "index": 5027,
    "file": "img/IMG_5027.webp"
  },
  {
    "index": 5028,
    "file": "img/IMG_5028.webp"
  },
  {
    "index": 5029,
    "file": "img/IMG_5029.webp"
  },
  {
    "index": 5030,
    "file": "img/IMG_5030.webp"
  },
  {
    "index": 5031,
    "file": "img/IMG_5031.webp"
  },
  {
    "index": 5032,
    "file": "img/IMG_5032.webp"
  },
  {
    "index": 5033,
    "file": "img/IMG_5033.webp"
  },
  {
    "index": 5034,
    "file": "img/IMG_5034.webp"
  },
  {
    "index": 5035,
    "file": "img/IMG_5035.webp"
  },
  {
    "index": 5036,
    "file": "img/IMG_5036.webp"
  },
  {
    "index": 5037,
    "file": "img/IMG_5037.webp"
  },
  {
    "index": 5038,
    "file": "img/IMG_5038.webp"
  },
  {
    "index": 5039,
    "file": "img/IMG_5039.webp"
  },
  {
    "index": 5040,
    "file": "img/IMG_5040.webp"
  },
  {
    "index": 5041,
    "file": "img/IMG_5041.webp"
  },
  {
    "index": 5042,
    "file": "img/IMG_5042.webp"
  },
  {
    "index": 5043,
    "file": "img/IMG_5043.webp"
  },
  {
    "index": 5044,
    "file": "img/IMG_5044.webp"
  },
  {
    "index": 5045,
    "file": "img/IMG_5045.webp"
  },
  {
    "index": 5046,
    "file": "img/IMG_5046.webp"
  },
  {
    "index": 5047,
    "file": "img/IMG_5047.webp"
  },
  {
    "index": 5048,
    "file": "img/IMG_5048.webp"
  },
  {
    "index": 5049,
    "file": "img/IMG_5049.webp"
  },
  {
    "index": 5050,
    "file": "img/IMG_5050.webp"
  },
  {
    "index": 5051,
    "file": "img/IMG_5051.webp"
  },
  {
    "index": 5052,
    "file": "img/IMG_5052.webp"
  },
  {
    "index": 5053,
    "file": "img/IMG_5053.webp"
  },
  {
    "index": 5054,
    "file": "img/IMG_5054.webp"
  },
  {
    "index": 5055,
    "file": "img/IMG_5055.webp"
  },
  {
    "index": 5056,
    "file": "img/IMG_5056.webp"
  },
  {
    "index": 5057,
    "file": "img/IMG_5057.webp"
  },
  {
    "index": 5058,
    "file": "img/IMG_5058.webp"
  },
  {
    "index": 5059,
    "file": "img/IMG_5059.webp"
  },
  {
    "index": 5060,
    "file": "img/IMG_5060.webp"
  },
  {
    "index": 5061,
    "file": "img/IMG_5061.webp"
  },
  {
    "index": 5062,
    "file": "img/IMG_5062.webp"
  },
  {
    "index": 5063,
    "file": "img/IMG_5063.webp"
  },
  {
    "index": 5064,
    "file": "img/IMG_5064.webp"
  },
  {
    "index": 5065,
    "file": "img/IMG_5065.webp"
  },
  {
    "index": 5066,
    "file": "img/IMG_5066.webp"
  },
  {
    "index": 5067,
    "file": "img/IMG_5067.webp"
  },
  {
    "index": 5068,
    "file": "img/IMG_5068.webp"
  },
  {
    "index": 5069,
    "file": "img/IMG_5069.webp"
  },
  {
    "index": 5070,
    "file": "img/IMG_5070.webp"
  },
  {
    "index": 5071,
    "file": "img/IMG_5071.webp"
  },
  {
    "index": 5072,
    "file": "img/IMG_5072.webp"
  },
  {
    "index": 5073,
    "file": "img/IMG_5073.webp"
  },
  {
    "index": 5074,
    "file": "img/IMG_5074.webp"
  },
  {
    "index": 5075,
    "file": "img/IMG_5075.webp"
  },
  {
    "index": 5076,
    "file": "img/IMG_5076.webp"
  },
  {
    "index": 5077,
    "file": "img/IMG_5077.webp"
  },
  {
    "index": 5078,
    "file": "img/IMG_5078.webp"
  },
  {
    "index": 5079,
    "file": "img/IMG_5079.webp"
  },
  {
    "index": 5080,
    "file": "img/IMG_5080.webp"
  },
  {
    "index": 5081,
    "file": "img/IMG_5081.webp"
  },
  {
    "index": 5082,
    "file": "img/IMG_5082.webp"
  },
  {
    "index": 5083,
    "file": "img/IMG_5083.webp"
  },
  {
    "index": 5084,
    "file": "img/IMG_5084.webp"
  },
  {
    "index": 5085,
    "file": "img/IMG_5085.webp"
  },
  {
    "index": 5086,
    "file": "img/IMG_5086.webp"
  },
  {
    "index": 5087,
    "file": "img/IMG_5087.webp"
  },
  {
    "index": 5088,
    "file": "img/IMG_5088.webp"
  },
  {
    "index": 5089,
    "file": "img/IMG_5089.webp"
  },
  {
    "index": 5090,
    "file": "img/IMG_5090.webp"
  },
  {
    "index": 5091,
    "file": "img/IMG_5091.webp"
  },
  {
    "index": 5092,
    "file": "img/IMG_5092.webp"
  },
  {
    "index": 5093,
    "file": "img/IMG_5093.webp"
  },
  {
    "index": 5094,
    "file": "img/IMG_5094.webp"
  },
  {
    "index": 5095,
    "file": "img/IMG_5095.webp"
  },
  {
    "index": 5096,
    "file": "img/IMG_5096.webp"
  },
  {
    "index": 5097,
    "file": "img/IMG_5097.webp"
  },
  {
    "index": 5098,
    "file": "img/IMG_5098.webp"
  },
  {
    "index": 5099,
    "file": "img/IMG_5099.webp"
  },
  {
    "index": 5100,
    "file": "img/IMG_5100.webp"
  },
  {
    "index": 5101,
    "file": "img/IMG_5101.webp"
  },
  {
    "index": 5102,
    "file": "img/IMG_5102.webp"
  },
  {
    "index": 5103,
    "file": "img/IMG_5103.webp"
  },
  {
    "index": 5104,
    "file": "img/IMG_5104.webp"
  },
  {
    "index": 5105,
    "file": "img/IMG_5105.webp"
  },
  {
    "index": 5106,
    "file": "img/IMG_5106.webp"
  },
  {
    "index": 5107,
    "file": "img/IMG_5107.webp"
  },
  {
    "index": 5108,
    "file": "img/IMG_5108.webp"
  },
  {
    "index": 5109,
    "file": "img/IMG_5109.webp"
  },
  {
    "index": 5110,
    "file": "img/IMG_5110.webp"
  },
  {
    "index": 5111,
    "file": "img/IMG_5111.webp"
  },
  {
    "index": 5112,
    "file": "img/IMG_5112.webp"
  },
  {
    "index": 5113,
    "file": "img/IMG_5113.webp"
  },
  {
    "index": 5114,
    "file": "img/IMG_5114.webp"
  },
  {
    "index": 5115,
    "file": "img/IMG_5115.webp"
  },
  {
    "index": 5116,
    "file": "img/IMG_5116.webp"
  },
  {
    "index": 5117,
    "file": "img/IMG_5117.webp"
  },
  {
    "index": 5118,
    "file": "img/IMG_5118.webp"
  },
  {
    "index": 5119,
    "file": "img/IMG_5119.webp"
  },
  {
    "index": 5120,
    "file": "img/IMG_5120.webp"
  },
  {
    "index": 5121,
    "file": "img/IMG_5121.webp"
  },
  {
    "index": 5122,
    "file": "img/IMG_5122.webp"
  },
  {
    "index": 5123,
    "file": "img/IMG_5123.webp"
  },
  {
    "index": 5124,
    "file": "img/IMG_5124.webp"
  },
  {
    "index": 5125,
    "file": "img/IMG_5125.webp"
  },
  {
    "index": 5126,
    "file": "img/IMG_5126.webp"
  },
  {
    "index": 5127,
    "file": "img/IMG_5127.webp"
  },
  {
    "index": 5128,
    "file": "img/IMG_5128.webp"
  },
  {
    "index": 5129,
    "file": "img/IMG_5129.webp"
  },
  {
    "index": 5130,
    "file": "img/IMG_5130.webp"
  },
  {
    "index": 5131,
    "file": "img/IMG_5131.webp"
  },
  {
    "index": 5132,
    "file": "img/IMG_5132.webp"
  },
  {
    "index": 5133,
    "file": "img/IMG_5133.webp"
  },
  {
    "index": 5134,
    "file": "img/IMG_5134.webp"
  },
  {
    "index": 5135,
    "file": "img/IMG_5135.webp"
  },
  {
    "index": 5136,
    "file": "img/IMG_5136.webp"
  },
  {
    "index": 5137,
    "file": "img/IMG_5137.webp"
  },
  {
    "index": 5138,
    "file": "img/IMG_5138.webp"
  },
  {
    "index": 5139,
    "file": "img/IMG_5139.webp"
  },
  {
    "index": 5140,
    "file": "img/IMG_5140.webp"
  },
  {
    "index": 5141,
    "file": "img/IMG_5141.webp"
  },
  {
    "index": 5142,
    "file": "img/IMG_5142.webp"
  },
  {
    "index": 5143,
    "file": "img/IMG_5143.webp"
  },
  {
    "index": 5144,
    "file": "img/IMG_5144.webp"
  },
  {
    "index": 5145,
    "file": "img/IMG_5145.webp"
  },
  {
    "index": 5146,
    "file": "img/IMG_5146.webp"
  },
  {
    "index": 5147,
    "file": "img/IMG_5147.webp"
  },
  {
    "index": 5148,
    "file": "img/IMG_5148.webp"
  },
  {
    "index": 5149,
    "file": "img/IMG_5149.webp"
  },
  {
    "index": 5150,
    "file": "img/IMG_5150.webp"
  },
  {
    "index": 5151,
    "file": "img/IMG_5151.webp"
  },
  {
    "index": 5152,
    "file": "img/IMG_5152.webp"
  },
  {
    "index": 5153,
    "file": "img/IMG_5153.webp"
  },
  {
    "index": 5154,
    "file": "img/IMG_5154.webp"
  },
  {
    "index": 5155,
    "file": "img/IMG_5155.webp"
  },
  {
    "index": 5156,
    "file": "img/IMG_5156.webp"
  },
  {
    "index": 5157,
    "file": "img/IMG_5157.webp"
  },
  {
    "index": 5158,
    "file": "img/IMG_5158.webp"
  },
  {
    "index": 5159,
    "file": "img/IMG_5159.webp"
  },
  {
    "index": 5160,
    "file": "img/IMG_5160.webp"
  },
  {
    "index": 5161,
    "file": "img/IMG_5161.webp"
  },
  {
    "index": 5162,
    "file": "img/IMG_5162.webp"
  },
  {
    "index": 5163,
    "file": "img/IMG_5163.webp"
  },
  {
    "index": 5164,
    "file": "img/IMG_5164.webp"
  },
  {
    "index": 5165,
    "file": "img/IMG_5165.webp"
  },
  {
    "index": 5166,
    "file": "img/IMG_5166.webp"
  },
  {
    "index": 5167,
    "file": "img/IMG_5167.webp"
  },
  {
    "index": 5168,
    "file": "img/IMG_5168.webp"
  },
  {
    "index": 5169,
    "file": "img/IMG_5169.webp"
  },
  {
    "index": 5170,
    "file": "img/IMG_5170.webp"
  },
  {
    "index": 5171,
    "file": "img/IMG_5171.webp"
  },
  {
    "index": 5172,
    "file": "img/IMG_5172.webp"
  },
  {
    "index": 5173,
    "file": "img/IMG_5173.webp"
  },
  {
    "index": 5174,
    "file": "img/IMG_5174.webp"
  },
  {
    "index": 5175,
    "file": "img/IMG_5175.webp"
  },
  {
    "index": 5176,
    "file": "img/IMG_5176.webp"
  },
  {
    "index": 5177,
    "file": "img/IMG_5177.webp"
  },
  {
    "index": 5178,
    "file": "img/IMG_5178.webp"
  },
  {
    "index": 5179,
    "file": "img/IMG_5179.webp"
  },
  {
    "index": 5180,
    "file": "img/IMG_5180.webp"
  },
  {
    "index": 5181,
    "file": "img/IMG_5181.webp"
  },
  {
    "index": 5182,
    "file": "img/IMG_5182.webp"
  },
  {
    "index": 5183,
    "file": "img/IMG_5183.webp"
  },
  {
    "index": 5184,
    "file": "img/IMG_5184.webp"
  },
  {
    "index": 5185,
    "file": "img/IMG_5185.webp"
  },
  {
    "index": 5186,
    "file": "img/IMG_5186.webp"
  },
  {
    "index": 5187,
    "file": "img/IMG_5187.webp"
  },
  {
    "index": 5188,
    "file": "img/IMG_5188.webp"
  },
  {
    "index": 5189,
    "file": "img/IMG_5189.webp"
  },
  {
    "index": 5190,
    "file": "img/IMG_5190.webp"
  },
  {
    "index": 5191,
    "file": "img/IMG_5191.webp"
  },
  {
    "index": 5192,
    "file": "img/IMG_5192.webp"
  },
  {
    "index": 5193,
    "file": "img/IMG_5193.webp"
  },
  {
    "index": 5194,
    "file": "img/IMG_5194.webp"
  },
  {
    "index": 5195,
    "file": "img/IMG_5195.webp"
  },
  {
    "index": 5196,
    "file": "img/IMG_5196.webp"
  },
  {
    "index": 5197,
    "file": "img/IMG_5197.webp"
  },
  {
    "index": 5198,
    "file": "img/IMG_5198.webp"
  },
  {
    "index": 5199,
    "file": "img/IMG_5199.webp"
  },
  {
    "index": 5200,
    "file": "img/IMG_5200.webp"
  },
  {
    "index": 5201,
    "file": "img/IMG_5201.webp"
  },
  {
    "index": 5202,
    "file": "img/IMG_5202.webp"
  },
  {
    "index": 5203,
    "file": "img/IMG_5203.webp"
  },
  {
    "index": 5204,
    "file": "img/IMG_5204.webp"
  },
  {
    "index": 5205,
    "file": "img/IMG_5205.webp"
  },
  {
    "index": 5206,
    "file": "img/IMG_5206.webp"
  },
  {
    "index": 5207,
    "file": "img/IMG_5207.webp"
  },
  {
    "index": 5208,
    "file": "img/IMG_5208.webp"
  },
  {
    "index": 5209,
    "file": "img/IMG_5209.webp"
  },
  {
    "index": 5210,
    "file": "img/IMG_5210.webp"
  },
  {
    "index": 5211,
    "file": "img/IMG_5211.webp"
  },
  {
    "index": 5212,
    "file": "img/IMG_5212.webp"
  },
  {
    "index": 5213,
    "file": "img/IMG_5213.webp"
  },
  {
    "index": 5214,
    "file": "img/IMG_5214.webp"
  },
  {
    "index": 5215,
    "file": "img/IMG_5215.webp"
  },
  {
    "index": 5216,
    "file": "img/IMG_5216.webp"
  },
  {
    "index": 5217,
    "file": "img/IMG_5217.webp"
  },
  {
    "index": 5218,
    "file": "img/IMG_5218.webp"
  },
  {
    "index": 5219,
    "file": "img/IMG_5219.webp"
  },
  {
    "index": 5220,
    "file": "img/IMG_5220.webp"
  },
  {
    "index": 5221,
    "file": "img/IMG_5221.webp"
  },
  {
    "index": 5222,
    "file": "img/IMG_5222.webp"
  },
  {
    "index": 5223,
    "file": "img/IMG_5223.webp"
  },
  {
    "index": 5224,
    "file": "img/IMG_5224.webp"
  },
  {
    "index": 5225,
    "file": "img/IMG_5225.webp"
  },
  {
    "index": 5226,
    "file": "img/IMG_5226.webp"
  },
  {
    "index": 5227,
    "file": "img/IMG_5227.webp"
  },
  {
    "index": 5228,
    "file": "img/IMG_5228.webp"
  },
  {
    "index": 5229,
    "file": "img/IMG_5229.webp"
  },
  {
    "index": 5230,
    "file": "img/IMG_5230.webp"
  },
  {
    "index": 5231,
    "file": "img/IMG_5231.webp"
  },
  {
    "index": 5232,
    "file": "img/IMG_5232.webp"
  },
  {
    "index": 5233,
    "file": "img/IMG_5233.webp"
  },
  {
    "index": 5234,
    "file": "img/IMG_5234.webp"
  },
  {
    "index": 5235,
    "file": "img/IMG_5235.webp"
  },
  {
    "index": 5236,
    "file": "img/IMG_5236.webp"
  },
  {
    "index": 5237,
    "file": "img/IMG_5237.webp"
  },
  {
    "index": 5238,
    "file": "img/IMG_5238.webp"
  },
  {
    "index": 5239,
    "file": "img/IMG_5239.webp"
  },
  {
    "index": 5240,
    "file": "img/IMG_5240.webp"
  },
  {
    "index": 5241,
    "file": "img/IMG_5241.webp"
  },
  {
    "index": 5242,
    "file": "img/IMG_5242.webp"
  },
  {
    "index": 5243,
    "file": "img/IMG_5243.webp"
  },
  {
    "index": 5244,
    "file": "img/IMG_5244.webp"
  },
  {
    "index": 5245,
    "file": "img/IMG_5245.webp"
  },
  {
    "index": 5246,
    "file": "img/IMG_5246.webp"
  },
  {
    "index": 5247,
    "file": "img/IMG_5247.webp"
  },
  {
    "index": 5248,
    "file": "img/IMG_5248.webp"
  },
  {
    "index": 5249,
    "file": "img/IMG_5249.webp"
  },
  {
    "index": 5250,
    "file": "img/IMG_5250.webp"
  },
  {
    "index": 5251,
    "file": "img/IMG_5251.webp"
  },
  {
    "index": 5252,
    "file": "img/IMG_5252.webp"
  },
  {
    "index": 5253,
    "file": "img/IMG_5253.webp"
  },
  {
    "index": 5254,
    "file": "img/IMG_5254.webp"
  },
  {
    "index": 5255,
    "file": "img/IMG_5255.webp"
  },
  {
    "index": 5256,
    "file": "img/IMG_5256.webp"
  },
  {
    "index": 5257,
    "file": "img/IMG_5257.webp"
  },
  {
    "index": 5258,
    "file": "img/IMG_5258.webp"
  },
  {
    "index": 5259,
    "file": "img/IMG_5259.webp"
  },
  {
    "index": 5260,
    "file": "img/IMG_5260.webp"
  },
  {
    "index": 5261,
    "file": "img/IMG_5261.webp"
  },
  {
    "index": 5262,
    "file": "img/IMG_5262.webp"
  },
  {
    "index": 5263,
    "file": "img/IMG_5263.webp"
  },
  {
    "index": 5264,
    "file": "img/IMG_5264.webp"
  },
  {
    "index": 5265,
    "file": "img/IMG_5265.webp"
  },
  {
    "index": 5266,
    "file": "img/IMG_5266.webp"
  },
  {
    "index": 5267,
    "file": "img/IMG_5267.webp"
  },
  {
    "index": 5268,
    "file": "img/IMG_5268.webp"
  },
  {
    "index": 5269,
    "file": "img/IMG_5269.webp"
  },
  {
    "index": 5270,
    "file": "img/IMG_5270.webp"
  },
  {
    "index": 5271,
    "file": "img/IMG_5271.webp"
  },
  {
    "index": 5272,
    "file": "img/IMG_5272.webp"
  },
  {
    "index": 5273,
    "file": "img/IMG_5273.webp"
  },
  {
    "index": 5274,
    "file": "img/IMG_5274.webp"
  },
  {
    "index": 5275,
    "file": "img/IMG_5275.webp"
  },
  {
    "index": 5276,
    "file": "img/IMG_5276.webp"
  },
  {
    "index": 5277,
    "file": "img/IMG_5277.webp"
  },
  {
    "index": 5278,
    "file": "img/IMG_5278.webp"
  },
  {
    "index": 5279,
    "file": "img/IMG_5279.webp"
  },
  {
    "index": 5280,
    "file": "img/IMG_5280.webp"
  },
  {
    "index": 5281,
    "file": "img/IMG_5281.webp"
  },
  {
    "index": 5282,
    "file": "img/IMG_5282.webp"
  },
  {
    "index": 5283,
    "file": "img/IMG_5283.webp"
  },
  {
    "index": 5284,
    "file": "img/IMG_5284.webp"
  },
  {
    "index": 5285,
    "file": "img/IMG_5285.webp"
  },
  {
    "index": 5286,
    "file": "img/IMG_5286.webp"
  },
  {
    "index": 5287,
    "file": "img/IMG_5287.webp"
  },
  {
    "index": 5288,
    "file": "img/IMG_5288.webp"
  },
  {
    "index": 5289,
    "file": "img/IMG_5289.webp"
  },
  {
    "index": 5290,
    "file": "img/IMG_5290.webp"
  },
  {
    "index": 5291,
    "file": "img/IMG_5291.webp"
  },
  {
    "index": 5292,
    "file": "img/IMG_5292.webp"
  },
  {
    "index": 5293,
    "file": "img/IMG_5293.webp"
  },
  {
    "index": 5294,
    "file": "img/IMG_5294.webp"
  },
  {
    "index": 5295,
    "file": "img/IMG_5295.webp"
  },
  {
    "index": 5296,
    "file": "img/IMG_5296.webp"
  },
  {
    "index": 5297,
    "file": "img/IMG_5297.webp"
  },
  {
    "index": 5298,
    "file": "img/IMG_5298.webp"
  },
  {
    "index": 5299,
    "file": "img/IMG_5299.webp"
  },
  {
    "index": 5300,
    "file": "img/IMG_5300.webp"
  },
  {
    "index": 5301,
    "file": "img/IMG_5301.webp"
  },
  {
    "index": 5302,
    "file": "img/IMG_5302.webp"
  },
  {
    "index": 5303,
    "file": "img/IMG_5303.webp"
  },
  {
    "index": 5304,
    "file": "img/IMG_5304.webp"
  },
  {
    "index": 5305,
    "file": "img/IMG_5305.webp"
  },
  {
    "index": 5306,
    "file": "img/IMG_5306.webp"
  },
  {
    "index": 5307,
    "file": "img/IMG_5307.webp"
  },
  {
    "index": 5308,
    "file": "img/IMG_5308.webp"
  },
  {
    "index": 5309,
    "file": "img/IMG_5309.webp"
  },
  {
    "index": 5310,
    "file": "img/IMG_5310.webp"
  },
  {
    "index": 5311,
    "file": "img/IMG_5311.webp"
  },
  {
    "index": 5312,
    "file": "img/IMG_5312.webp"
  },
  {
    "index": 5313,
    "file": "img/IMG_5313.webp"
  },
  {
    "index": 5314,
    "file": "img/IMG_5314.webp"
  },
  {
    "index": 5315,
    "file": "img/IMG_5315.webp"
  },
  {
    "index": 5316,
    "file": "img/IMG_5316.webp"
  },
  {
    "index": 5317,
    "file": "img/IMG_5317.webp"
  },
  {
    "index": 5318,
    "file": "img/IMG_5318.webp"
  },
  {
    "index": 5319,
    "file": "img/IMG_5319.webp"
  },
  {
    "index": 5320,
    "file": "img/IMG_5320.webp"
  },
  {
    "index": 5321,
    "file": "img/IMG_5321.webp"
  },
  {
    "index": 5322,
    "file": "img/IMG_5322.webp"
  },
  {
    "index": 5323,
    "file": "img/IMG_5323.webp"
  },
  {
    "index": 5324,
    "file": "img/IMG_5324.webp"
  },
  {
    "index": 5325,
    "file": "img/IMG_5325.webp"
  },
  {
    "index": 5326,
    "file": "img/IMG_5326.webp"
  },
  {
    "index": 5327,
    "file": "img/IMG_5327.webp"
  },
  {
    "index": 5328,
    "file": "img/IMG_5328.webp"
  },
  {
    "index": 5329,
    "file": "img/IMG_5329.webp"
  },
  {
    "index": 5330,
    "file": "img/IMG_5330.webp"
  },
  {
    "index": 5331,
    "file": "img/IMG_5331.webp"
  },
  {
    "index": 5332,
    "file": "img/IMG_5332.webp"
  },
  {
    "index": 5333,
    "file": "img/IMG_5333.webp"
  },
  {
    "index": 5334,
    "file": "img/IMG_5334.webp"
  },
  {
    "index": 5335,
    "file": "img/IMG_5335.webp"
  },
  {
    "index": 5336,
    "file": "img/IMG_5336.webp"
  },
  {
    "index": 5337,
    "file": "img/IMG_5337.webp"
  },
  {
    "index": 5338,
    "file": "img/IMG_5338.webp"
  },
  {
    "index": 5339,
    "file": "img/IMG_5339.webp"
  },
  {
    "index": 5340,
    "file": "img/IMG_5340.webp"
  },
  {
    "index": 5341,
    "file": "img/IMG_5341.webp"
  },
  {
    "index": 5342,
    "file": "img/IMG_5342.webp"
  },
  {
    "index": 5343,
    "file": "img/IMG_5343.webp"
  },
  {
    "index": 5344,
    "file": "img/IMG_5344.webp"
  },
  {
    "index": 5345,
    "file": "img/IMG_5345.webp"
  },
  {
    "index": 5346,
    "file": "img/IMG_5346.webp"
  },
  {
    "index": 5347,
    "file": "img/IMG_5347.webp"
  },
  {
    "index": 5348,
    "file": "img/IMG_5348.webp"
  },
  {
    "index": 5349,
    "file": "img/IMG_5349.webp"
  },
  {
    "index": 5350,
    "file": "img/IMG_5350.webp"
  },
  {
    "index": 5351,
    "file": "img/IMG_5351.webp"
  },
  {
    "index": 5352,
    "file": "img/IMG_5352.webp"
  },
  {
    "index": 5353,
    "file": "img/IMG_5353.webp"
  },
  {
    "index": 5354,
    "file": "img/IMG_5354.webp"
  },
  {
    "index": 5355,
    "file": "img/IMG_5355.webp"
  },
  {
    "index": 5356,
    "file": "img/IMG_5356.webp"
  },
  {
    "index": 5357,
    "file": "img/IMG_5357.webp"
  },
  {
    "index": 5358,
    "file": "img/IMG_5358.webp"
  },
  {
    "index": 5359,
    "file": "img/IMG_5359.webp"
  },
  {
    "index": 5360,
    "file": "img/IMG_5360.webp"
  },
  {
    "index": 5361,
    "file": "img/IMG_5361.webp"
  },
  {
    "index": 5362,
    "file": "img/IMG_5362.webp"
  },
  {
    "index": 5363,
    "file": "img/IMG_5363.webp"
  },
  {
    "index": 5364,
    "file": "img/IMG_5364.webp"
  },
  {
    "index": 5365,
    "file": "img/IMG_5365.webp"
  },
  {
    "index": 5366,
    "file": "img/IMG_5366.webp"
  },
  {
    "index": 5367,
    "file": "img/IMG_5367.webp"
  },
  {
    "index": 5368,
    "file": "img/IMG_5368.webp"
  },
  {
    "index": 5369,
    "file": "img/IMG_5369.webp"
  },
  {
    "index": 5370,
    "file": "img/IMG_5370.webp"
  },
  {
    "index": 5371,
    "file": "img/IMG_5371.webp"
  },
  {
    "index": 5372,
    "file": "img/IMG_5372.webp"
  },
  {
    "index": 5373,
    "file": "img/IMG_5373.webp"
  },
  {
    "index": 5374,
    "file": "img/IMG_5374.webp"
  },
  {
    "index": 5375,
    "file": "img/IMG_5375.webp"
  },
  {
    "index": 5376,
    "file": "img/IMG_5376.webp"
  },
  {
    "index": 5377,
    "file": "img/IMG_5377.webp"
  },
  {
    "index": 5378,
    "file": "img/IMG_5378.webp"
  },
  {
    "index": 5379,
    "file": "img/IMG_5379.webp"
  },
  {
    "index": 5380,
    "file": "img/IMG_5380.webp"
  },
  {
    "index": 5381,
    "file": "img/IMG_5381.webp"
  },
  {
    "index": 5382,
    "file": "img/IMG_5382.webp"
  },
  {
    "index": 5383,
    "file": "img/IMG_5383.webp"
  },
  {
    "index": 5384,
    "file": "img/IMG_5384.webp"
  },
  {
    "index": 5385,
    "file": "img/IMG_5385.webp"
  },
  {
    "index": 5386,
    "file": "img/IMG_5386.webp"
  },
  {
    "index": 5387,
    "file": "img/IMG_5387.webp"
  },
  {
    "index": 5388,
    "file": "img/IMG_5388.webp"
  },
  {
    "index": 5389,
    "file": "img/IMG_5389.webp"
  },
  {
    "index": 5390,
    "file": "img/IMG_5390.webp"
  },
  {
    "index": 5391,
    "file": "img/IMG_5391.webp"
  },
  {
    "index": 5392,
    "file": "img/IMG_5392.webp"
  },
  {
    "index": 5393,
    "file": "img/IMG_5393.webp"
  },
  {
    "index": 5394,
    "file": "img/IMG_5394.webp"
  },
  {
    "index": 5395,
    "file": "img/IMG_5395.webp"
  },
  {
    "index": 5396,
    "file": "img/IMG_5396.webp"
  },
  {
    "index": 5397,
    "file": "img/IMG_5397.webp"
  },
  {
    "index": 5398,
    "file": "img/IMG_5398.webp"
  },
  {
    "index": 5399,
    "file": "img/IMG_5399.webp"
  },
  {
    "index": 5400,
    "file": "img/IMG_5400.webp"
  },
  {
    "index": 5401,
    "file": "img/IMG_5401.webp"
  },
  {
    "index": 5402,
    "file": "img/IMG_5402.webp"
  },
  {
    "index": 5403,
    "file": "img/IMG_5403.webp"
  },
  {
    "index": 5404,
    "file": "img/IMG_5404.webp"
  },
  {
    "index": 5405,
    "file": "img/IMG_5405.webp"
  },
  {
    "index": 5406,
    "file": "img/IMG_5406.webp"
  },
  {
    "index": 5407,
    "file": "img/IMG_5407.webp"
  },
  {
    "index": 5408,
    "file": "img/IMG_5408.webp"
  },
  {
    "index": 5409,
    "file": "img/IMG_5409.webp"
  },
  {
    "index": 5410,
    "file": "img/IMG_5410.webp"
  },
  {
    "index": 5411,
    "file": "img/IMG_5411.webp"
  },
  {
    "index": 5412,
    "file": "img/IMG_5412.webp"
  },
  {
    "index": 5413,
    "file": "img/IMG_5413.webp"
  },
  {
    "index": 5414,
    "file": "img/IMG_5414.webp"
  },
  {
    "index": 5415,
    "file": "img/IMG_5415.webp"
  },
  {
    "index": 5416,
    "file": "img/IMG_5416.webp"
  },
  {
    "index": 5417,
    "file": "img/IMG_5417.webp"
  },
  {
    "index": 5418,
    "file": "img/IMG_5418.webp"
  },
  {
    "index": 5419,
    "file": "img/IMG_5419.webp"
  },
  {
    "index": 5420,
    "file": "img/IMG_5420.webp"
  },
  {
    "index": 5421,
    "file": "img/IMG_5421.webp"
  },
  {
    "index": 5422,
    "file": "img/IMG_5422.webp"
  },
  {
    "index": 5423,
    "file": "img/IMG_5423.webp"
  },
  {
    "index": 5424,
    "file": "img/IMG_5424.webp"
  },
  {
    "index": 5425,
    "file": "img/IMG_5425.webp"
  },
  {
    "index": 5787,
    "file": "img/IMG_5787.webp"
  },
  {
    "index": 5788,
    "file": "img/IMG_5788.webp"
  },
  {
    "index": 5789,
    "file": "img/IMG_5789.webp"
  },
  {
    "index": 5790,
    "file": "img/IMG_5790.webp"
  },
  {
    "index": 5791,
    "file": "img/IMG_5791.webp"
  },
  {
    "index": 5792,
    "file": "img/IMG_5792.webp"
  },
  {
    "index": 5793,
    "file": "img/IMG_5793.webp"
  },
  {
    "index": 5794,
    "file": "img/IMG_5794.webp"
  },
  {
    "index": 5795,
    "file": "img/IMG_5795.webp"
  },
  {
    "index": 5796,
    "file": "img/IMG_5796.webp"
  },
  {
    "index": 5797,
    "file": "img/IMG_5797.webp"
  },
  {
    "index": 5798,
    "file": "img/IMG_5798.webp"
  },
  {
    "index": 5799,
    "file": "img/IMG_5799.webp"
  },
  {
    "index": 5800,
    "file": "img/IMG_5800.webp"
  },
  {
    "index": 5801,
    "file": "img/IMG_5801.webp"
  },
  {
    "index": 5802,
    "file": "img/IMG_5802.webp"
  },
  {
    "index": 5803,
    "file": "img/IMG_5803.webp"
  },
  {
    "index": 5804,
    "file": "img/IMG_5804.webp"
  },
  {
    "index": 5805,
    "file": "img/IMG_5805.webp"
  },
  {
    "index": 5806,
    "file": "img/IMG_5806.webp"
  },
  {
    "index": 5807,
    "file": "img/IMG_5807.webp"
  },
  {
    "index": 5808,
    "file": "img/IMG_5808.webp"
  },
  {
    "index": 5809,
    "file": "img/IMG_5809.webp"
  },
  {
    "index": 5810,
    "file": "img/IMG_5810.webp"
  },
  {
    "index": 5811,
    "file": "img/IMG_5811.webp"
  },
  {
    "index": 5812,
    "file": "img/IMG_5812.webp"
  },
  {
    "index": 5813,
    "file": "img/IMG_5813.webp"
  },
  {
    "index": 5814,
    "file": "img/IMG_5814.webp"
  },
  {
    "index": 5815,
    "file": "img/IMG_5815.webp"
  },
  {
    "index": 5816,
    "file": "img/IMG_5816.webp"
  },
  {
    "index": 5817,
    "file": "img/IMG_5817.webp"
  },
  {
    "index": 5818,
    "file": "img/IMG_5818.webp"
  },
  {
    "index": 5819,
    "file": "img/IMG_5819.webp"
  },
  {
    "index": 5820,
    "file": "img/IMG_5820.webp"
  },
  {
    "index": 5821,
    "file": "img/IMG_5821.webp"
  },
  {
    "index": 5822,
    "file": "img/IMG_5822.webp"
  },
  {
    "index": 5823,
    "file": "img/IMG_5823.webp"
  },
  {
    "index": 5824,
    "file": "img/IMG_5824.webp"
  },
  {
    "index": 5825,
    "file": "img/IMG_5825.webp"
  },
  {
    "index": 5826,
    "file": "img/IMG_5826.webp"
  },
  {
    "index": 5827,
    "file": "img/IMG_5827.webp"
  },
  {
    "index": 5828,
    "file": "img/IMG_5828.webp"
  },
  {
    "index": 5829,
    "file": "img/IMG_5829.webp"
  },
  {
    "index": 5830,
    "file": "img/IMG_5830.webp"
  },
  {
    "index": 5831,
    "file": "img/IMG_5831.webp"
  },
  {
    "index": 5832,
    "file": "img/IMG_5832.webp"
  },
  {
    "index": 5833,
    "file": "img/IMG_5833.webp"
  },
  {
    "index": 5834,
    "file": "img/IMG_5834.webp"
  },
  {
    "index": 5835,
    "file": "img/IMG_5835.webp"
  },
  {
    "index": 5836,
    "file": "img/IMG_5836.webp"
  },
  {
    "index": 5837,
    "file": "img/IMG_5837.webp"
  },
  {
    "index": 5838,
    "file": "img/IMG_5838.webp"
  },
  {
    "index": 5839,
    "file": "img/IMG_5839.webp"
  },
  {
    "index": 5840,
    "file": "img/IMG_5840.webp"
  },
  {
    "index": 5841,
    "file": "img/IMG_5841.webp"
  },
  {
    "index": 5842,
    "file": "img/IMG_5842.webp"
  },
  {
    "index": 5843,
    "file": "img/IMG_5843.webp"
  },
  {
    "index": 5844,
    "file": "img/IMG_5844.webp"
  },
  {
    "index": 5845,
    "file": "img/IMG_5845.webp"
  },
  {
    "index": 5846,
    "file": "img/IMG_5846.webp"
  },
  {
    "index": 5847,
    "file": "img/IMG_5847.webp"
  },
  {
    "index": 5848,
    "file": "img/IMG_5848.webp"
  },
  {
    "index": 5849,
    "file": "img/IMG_5849.webp"
  },
  {
    "index": 5850,
    "file": "img/IMG_5850.webp"
  },
  {
    "index": 5851,
    "file": "img/IMG_5851.webp"
  },
  {
    "index": 5852,
    "file": "img/IMG_5852.webp"
  },
  {
    "index": 5853,
    "file": "img/IMG_5853.webp"
  },
  {
    "index": 5854,
    "file": "img/IMG_5854.webp"
  },
  {
    "index": 5855,
    "file": "img/IMG_5855.webp"
  },
  {
    "index": 5856,
    "file": "img/IMG_5856.webp"
  },
  {
    "index": 5857,
    "file": "img/IMG_5857.webp"
  },
  {
    "index": 5858,
    "file": "img/IMG_5858.webp"
  },
  {
    "index": 5859,
    "file": "img/IMG_5859.webp"
  },
  {
    "index": 5860,
    "file": "img/IMG_5860.webp"
  },
  {
    "index": 5861,
    "file": "img/IMG_5861.webp"
  },
  {
    "index": 5862,
    "file": "img/IMG_5862.webp"
  },
  {
    "index": 5863,
    "file": "img/IMG_5863.webp"
  },
  {
    "index": 5864,
    "file": "img/IMG_5864.webp"
  },
  {
    "index": 5865,
    "file": "img/IMG_5865.webp"
  },
  {
    "index": 5866,
    "file": "img/IMG_5866.webp"
  },
  {
    "index": 5867,
    "file": "img/IMG_5867.webp"
  },
  {
    "index": 5868,
    "file": "img/IMG_5868.webp"
  },
  {
    "index": 5869,
    "file": "img/IMG_5869.webp"
  },
  {
    "index": 5870,
    "file": "img/IMG_5870.webp"
  },
  {
    "index": 5871,
    "file": "img/IMG_5871.webp"
  },
  {
    "index": 5872,
    "file": "img/IMG_5872.webp"
  },
  {
    "index": 5873,
    "file": "img/IMG_5873.webp"
  },
  {
    "index": 5874,
    "file": "img/IMG_5874.webp"
  },
  {
    "index": 5875,
    "file": "img/IMG_5875.webp"
  },
  {
    "index": 5876,
    "file": "img/IMG_5876.webp"
  },
  {
    "index": 5877,
    "file": "img/IMG_5877.webp"
  },
  {
    "index": 5878,
    "file": "img/IMG_5878.webp"
  },
  {
    "index": 5879,
    "file": "img/IMG_5879.webp"
  },
  {
    "index": 5880,
    "file": "img/IMG_5880.webp"
  },
  {
    "index": 5881,
    "file": "img/IMG_5881.webp"
  },
  {
    "index": 5882,
    "file": "img/IMG_5882.webp"
  },
  {
    "index": 5883,
    "file": "img/IMG_5883.webp"
  },
  {
    "index": 5884,
    "file": "img/IMG_5884.webp"
  },
  {
    "index": 5885,
    "file": "img/IMG_5885.webp"
  },
  {
    "index": 5886,
    "file": "img/IMG_5886.webp"
  },
  {
    "index": 5887,
    "file": "img/IMG_5887.webp"
  },
  {
    "index": 5888,
    "file": "img/IMG_5888.webp"
  },
  {
    "index": 5889,
    "file": "img/IMG_5889.webp"
  },
  {
    "index": 5890,
    "file": "img/IMG_5890.webp"
  },
  {
    "index": 5891,
    "file": "img/IMG_5891.webp"
  },
  {
    "index": 5892,
    "file": "img/IMG_5892.webp"
  },
  {
    "index": 5893,
    "file": "img/IMG_5893.webp"
  },
  {
    "index": 5894,
    "file": "img/IMG_5894.webp"
  },
  {
    "index": 5895,
    "file": "img/IMG_5895.webp"
  },
  {
    "index": 5896,
    "file": "img/IMG_5896.webp"
  },
  {
    "index": 5897,
    "file": "img/IMG_5897.webp"
  },
  {
    "index": 5898,
    "file": "img/IMG_5898.webp"
  },
  {
    "index": 5899,
    "file": "img/IMG_5899.webp"
  },
  {
    "index": 5900,
    "file": "img/IMG_5900.webp"
  },
  {
    "index": 5901,
    "file": "img/IMG_5901.webp"
  },
  {
    "index": 5902,
    "file": "img/IMG_5902.webp"
  },
  {
    "index": 5903,
    "file": "img/IMG_5903.webp"
  },
  {
    "index": 5904,
    "file": "img/IMG_5904.webp"
  },
  {
    "index": 5905,
    "file": "img/IMG_5905.webp"
  },
  {
    "index": 5906,
    "file": "img/IMG_5906.webp"
  },
  {
    "index": 5907,
    "file": "img/IMG_5907.webp"
  },
  {
    "index": 5908,
    "file": "img/IMG_5908.webp"
  },
  {
    "index": 5909,
    "file": "img/IMG_5909.webp"
  },
  {
    "index": 5910,
    "file": "img/IMG_5910.webp"
  },
  {
    "index": 5911,
    "file": "img/IMG_5911.webp"
  },
  {
    "index": 5912,
    "file": "img/IMG_5912.webp"
  },
  {
    "index": 5913,
    "file": "img/IMG_5913.webp"
  },
  {
    "index": 5914,
    "file": "img/IMG_5914.webp"
  },
  {
    "index": 5915,
    "file": "img/IMG_5915.webp"
  },
  {
    "index": 5916,
    "file": "img/IMG_5916.webp"
  },
  {
    "index": 5917,
    "file": "img/IMG_5917.webp"
  },
  {
    "index": 5918,
    "file": "img/IMG_5918.webp"
  },
  {
    "index": 5919,
    "file": "img/IMG_5919.webp"
  },
  {
    "index": 5920,
    "file": "img/IMG_5920.webp"
  },
  {
    "index": 5921,
    "file": "img/IMG_5921.webp"
  },
  {
    "index": 5922,
    "file": "img/IMG_5922.webp"
  },
  {
    "index": 5923,
    "file": "img/IMG_5923.webp"
  },
  {
    "index": 5924,
    "file": "img/IMG_5924.webp"
  },
  {
    "index": 5925,
    "file": "img/IMG_5925.webp"
  },
  {
    "index": 5926,
    "file": "img/IMG_5926.webp"
  },
  {
    "index": 5927,
    "file": "img/IMG_5927.webp"
  },
  {
    "index": 5928,
    "file": "img/IMG_5928.webp"
  },
  {
    "index": 5929,
    "file": "img/IMG_5929.webp"
  },
  {
    "index": 5930,
    "file": "img/IMG_5930.webp"
  },
  {
    "index": 5931,
    "file": "img/IMG_5931.webp"
  },
  {
    "index": 5932,
    "file": "img/IMG_5932.webp"
  },
  {
    "index": 5933,
    "file": "img/IMG_5933.webp"
  },
  {
    "index": 5934,
    "file": "img/IMG_5934.webp"
  },
  {
    "index": 5935,
    "file": "img/IMG_5935.webp"
  },
  {
    "index": 5936,
    "file": "img/IMG_5936.webp"
  },
  {
    "index": 5937,
    "file": "img/IMG_5937.webp"
  },
  {
    "index": 5938,
    "file": "img/IMG_5938.webp"
  },
  {
    "index": 5939,
    "file": "img/IMG_5939.webp"
  },
  {
    "index": 5940,
    "file": "img/IMG_5940.webp"
  },
  {
    "index": 5941,
    "file": "img/IMG_5941.webp"
  },
  {
    "index": 5942,
    "file": "img/IMG_5942.webp"
  },
  {
    "index": 5943,
    "file": "img/IMG_5943.webp"
  },
  {
    "index": 5944,
    "file": "img/IMG_5944.webp"
  },
  {
    "index": 5945,
    "file": "img/IMG_5945.webp"
  },
  {
    "index": 5946,
    "file": "img/IMG_5946.webp"
  },
  {
    "index": 5947,
    "file": "img/IMG_5947.webp"
  },
  {
    "index": 5948,
    "file": "img/IMG_5948.webp"
  },
  {
    "index": 5949,
    "file": "img/IMG_5949.webp"
  },
  {
    "index": 5950,
    "file": "img/IMG_5950.webp"
  },
  {
    "index": 5951,
    "file": "img/IMG_5951.webp"
  },
  {
    "index": 5952,
    "file": "img/IMG_5952.webp"
  },
  {
    "index": 5953,
    "file": "img/IMG_5953.webp"
  },
  {
    "index": 5954,
    "file": "img/IMG_5954.webp"
  },
  {
    "index": 5955,
    "file": "img/IMG_5955.webp"
  },
  {
    "index": 5956,
    "file": "img/IMG_5956.webp"
  },
  {
    "index": 5957,
    "file": "img/IMG_5957.webp"
  },
  {
    "index": 5958,
    "file": "img/IMG_5958.webp"
  },
  {
    "index": 5959,
    "file": "img/IMG_5959.webp"
  },
  {
    "index": 5960,
    "file": "img/IMG_5960.webp"
  },
  {
    "index": 5961,
    "file": "img/IMG_5961.webp"
  },
  {
    "index": 5962,
    "file": "img/IMG_5962.webp"
  },
  {
    "index": 5963,
    "file": "img/IMG_5963.webp"
  },
  {
    "index": 5964,
    "file": "img/IMG_5964.webp"
  },
  {
    "index": 5965,
    "file": "img/IMG_5965.webp"
  },
  {
    "index": 5966,
    "file": "img/IMG_5966.webp"
  },
  {
    "index": 5967,
    "file": "img/IMG_5967.webp"
  },
  {
    "index": 5968,
    "file": "img/IMG_5968.webp"
  },
  {
    "index": 5969,
    "file": "img/IMG_5969.webp"
  },
  {
    "index": 5970,
    "file": "img/IMG_5970.webp"
  },
  {
    "index": 5972,
    "file": "img/IMG_5972.webp"
  },
  {
    "index": 5973,
    "file": "img/IMG_5973.webp"
  },
  {
    "index": 5974,
    "file": "img/IMG_5974.webp"
  },
  {
    "index": 5975,
    "file": "img/IMG_5975.webp"
  },
  {
    "index": 5976,
    "file": "img/IMG_5976.webp"
  },
  {
    "index": 5977,
    "file": "img/IMG_5977.webp"
  },
  {
    "index": 5978,
    "file": "img/IMG_5978.webp"
  },
  {
    "index": 5979,
    "file": "img/IMG_5979.webp"
  },
  {
    "index": 5980,
    "file": "img/IMG_5980.webp"
  },
  {
    "index": 5981,
    "file": "img/IMG_5981.webp"
  },
  {
    "index": 5982,
    "file": "img/IMG_5982.webp"
  },
  {
    "index": 5983,
    "file": "img/IMG_5983.webp"
  },
  {
    "index": 5984,
    "file": "img/IMG_5984.webp"
  },
  {
    "index": 5985,
    "file": "img/IMG_5985.webp"
  },
  {
    "index": 5986,
    "file": "img/IMG_5986.webp"
  },
  {
    "index": 5987,
    "file": "img/IMG_5987.webp"
  },
  {
    "index": 5988,
    "file": "img/IMG_5988.webp"
  },
  {
    "index": 5989,
    "file": "img/IMG_5989.webp"
  },
  {
    "index": 5990,
    "file": "img/IMG_5990.webp"
  },
  {
    "index": 5991,
    "file": "img/IMG_5991.webp"
  },
  {
    "index": 5992,
    "file": "img/IMG_5992.webp"
  },
  {
    "index": 5993,
    "file": "img/IMG_5993.webp"
  },
  {
    "index": 5994,
    "file": "img/IMG_5994.webp"
  },
  {
    "index": 5995,
    "file": "img/IMG_5995.webp"
  },
  {
    "index": 5996,
    "file": "img/IMG_5996.webp"
  },
  {
    "index": 5997,
    "file": "img/IMG_5997.webp"
  },
  {
    "index": 5998,
    "file": "img/IMG_5998.webp"
  },
  {
    "index": 5999,
    "file": "img/IMG_5999.webp"
  },
  {
    "index": 6000,
    "file": "img/IMG_6000.webp"
  },
  {
    "index": 6001,
    "file": "img/IMG_6001.webp"
  },
  {
    "index": 6002,
    "file": "img/IMG_6002.webp"
  },
  {
    "index": 6003,
    "file": "img/IMG_6003.webp"
  },
  {
    "index": 6004,
    "file": "img/IMG_6004.webp"
  },
  {
    "index": 6005,
    "file": "img/IMG_6005.webp"
  },
  {
    "index": 6006,
    "file": "img/IMG_6006.webp"
  },
  {
    "index": 6007,
    "file": "img/IMG_6007.webp"
  },
  {
    "index": 6008,
    "file": "img/IMG_6008.webp"
  },
  {
    "index": 6009,
    "file": "img/IMG_6009.webp"
  },
  {
    "index": 6010,
    "file": "img/IMG_6010.webp"
  },
  {
    "index": 6011,
    "file": "img/IMG_6011.webp"
  },
  {
    "index": 6012,
    "file": "img/IMG_6012.webp"
  },
  {
    "index": 6013,
    "file": "img/IMG_6013.webp"
  },
  {
    "index": 6014,
    "file": "img/IMG_6014.webp"
  },
  {
    "index": 6015,
    "file": "img/IMG_6015.webp"
  },
  {
    "index": 6016,
    "file": "img/IMG_6016.webp"
  },
  {
    "index": 6017,
    "file": "img/IMG_6017.webp"
  },
  {
    "index": 6018,
    "file": "img/IMG_6018.webp"
  },
  {
    "index": 6019,
    "file": "img/IMG_6019.webp"
  },
  {
    "index": 6020,
    "file": "img/IMG_6020.webp"
  },
  {
    "index": 6021,
    "file": "img/IMG_6021.webp"
  },
  {
    "index": 6022,
    "file": "img/IMG_6022.webp"
  },
  {
    "index": 6023,
    "file": "img/IMG_6023.webp"
  },
  {
    "index": 6024,
    "file": "img/IMG_6024.webp"
  },
  {
    "index": 6025,
    "file": "img/IMG_6025.webp"
  },
  {
    "index": 6026,
    "file": "img/IMG_6026.webp"
  },
  {
    "index": 6027,
    "file": "img/IMG_6027.webp"
  },
  {
    "index": 6028,
    "file": "img/IMG_6028.webp"
  },
  {
    "index": 6029,
    "file": "img/IMG_6029.webp"
  },
  {
    "index": 6030,
    "file": "img/IMG_6030.webp"
  },
  {
    "index": 6031,
    "file": "img/IMG_6031.webp"
  },
  {
    "index": 6032,
    "file": "img/IMG_6032.webp"
  },
  {
    "index": 6033,
    "file": "img/IMG_6033.webp"
  },
  {
    "index": 6034,
    "file": "img/IMG_6034.webp"
  },
  {
    "index": 6035,
    "file": "img/IMG_6035.webp"
  },
  {
    "index": 6036,
    "file": "img/IMG_6036.webp"
  },
  {
    "index": 6037,
    "file": "img/IMG_6037.webp"
  },
  {
    "index": 6038,
    "file": "img/IMG_6038.webp"
  },
  {
    "index": 6039,
    "file": "img/IMG_6039.webp"
  },
  {
    "index": 6040,
    "file": "img/IMG_6040.webp"
  },
  {
    "index": 6041,
    "file": "img/IMG_6041.webp"
  },
  {
    "index": 6042,
    "file": "img/IMG_6042.webp"
  },
  {
    "index": 6043,
    "file": "img/IMG_6043.webp"
  },
  {
    "index": 6044,
    "file": "img/IMG_6044.webp"
  },
  {
    "index": 6045,
    "file": "img/IMG_6045.webp"
  },
  {
    "index": 6046,
    "file": "img/IMG_6046.webp"
  },
  {
    "index": 6047,
    "file": "img/IMG_6047.webp"
  },
  {
    "index": 6048,
    "file": "img/IMG_6048.webp"
  },
  {
    "index": 6049,
    "file": "img/IMG_6049.webp"
  },
  {
    "index": 6050,
    "file": "img/IMG_6050.webp"
  },
  {
    "index": 6051,
    "file": "img/IMG_6051.webp"
  },
  {
    "index": 6052,
    "file": "img/IMG_6052.webp"
  },
  {
    "index": 6053,
    "file": "img/IMG_6053.webp"
  },
  {
    "index": 6054,
    "file": "img/IMG_6054.webp"
  },
  {
    "index": 6055,
    "file": "img/IMG_6055.webp"
  },
  {
    "index": 6056,
    "file": "img/IMG_6056.webp"
  },
  {
    "index": 6057,
    "file": "img/IMG_6057.webp"
  },
  {
    "index": 6058,
    "file": "img/IMG_6058.webp"
  },
  {
    "index": 6059,
    "file": "img/IMG_6059.webp"
  },
  {
    "index": 6060,
    "file": "img/IMG_6060.webp"
  },
  {
    "index": 6061,
    "file": "img/IMG_6061.webp"
  },
  {
    "index": 6062,
    "file": "img/IMG_6062.webp"
  },
  {
    "index": 6063,
    "file": "img/IMG_6063.webp"
  },
  {
    "index": 6064,
    "file": "img/IMG_6064.webp"
  },
  {
    "index": 6065,
    "file": "img/IMG_6065.webp"
  },
  {
    "index": 6066,
    "file": "img/IMG_6066.webp"
  },
  {
    "index": 6067,
    "file": "img/IMG_6067.webp"
  },
  {
    "index": 6068,
    "file": "img/IMG_6068.webp"
  },
  {
    "index": 6069,
    "file": "img/IMG_6069.webp"
  },
  {
    "index": 6070,
    "file": "img/IMG_6070.webp"
  },
  {
    "index": 6071,
    "file": "img/IMG_6071.webp"
  },
  {
    "index": 6072,
    "file": "img/IMG_6072.webp"
  },
  {
    "index": 6073,
    "file": "img/IMG_6073.webp"
  },
  {
    "index": 6074,
    "file": "img/IMG_6074.webp"
  },
  {
    "index": 6075,
    "file": "img/IMG_6075.webp"
  },
  {
    "index": 6076,
    "file": "img/IMG_6076.webp"
  },
  {
    "index": 6077,
    "file": "img/IMG_6077.webp"
  },
  {
    "index": 6078,
    "file": "img/IMG_6078.webp"
  },
  {
    "index": 6079,
    "file": "img/IMG_6079.webp"
  },
  {
    "index": 6080,
    "file": "img/IMG_6080.webp"
  },
  {
    "index": 6081,
    "file": "img/IMG_6081.webp"
  },
  {
    "index": 6082,
    "file": "img/IMG_6082.webp"
  },
  {
    "index": 6083,
    "file": "img/IMG_6083.webp"
  },
  {
    "index": 6084,
    "file": "img/IMG_6084.webp"
  },
  {
    "index": 6085,
    "file": "img/IMG_6085.webp"
  },
  {
    "index": 6086,
    "file": "img/IMG_6086.webp"
  },
  {
    "index": 6087,
    "file": "img/IMG_6087.webp"
  },
  {
    "index": 6088,
    "file": "img/IMG_6088.webp"
  },
  {
    "index": 6089,
    "file": "img/IMG_6089.webp"
  },
  {
    "index": 6090,
    "file": "img/IMG_6090.webp"
  },
  {
    "index": 6091,
    "file": "img/IMG_6091.webp"
  },
  {
    "index": 6092,
    "file": "img/IMG_6092.webp"
  },
  {
    "index": 6093,
    "file": "img/IMG_6093.webp"
  },
  {
    "index": 6094,
    "file": "img/IMG_6094.webp"
  },
  {
    "index": 6095,
    "file": "img/IMG_6095.webp"
  },
  {
    "index": 6096,
    "file": "img/IMG_6096.webp"
  },
  {
    "index": 6097,
    "file": "img/IMG_6097.webp"
  },
  {
    "index": 6098,
    "file": "img/IMG_6098.webp"
  },
  {
    "index": 6099,
    "file": "img/IMG_6099.webp"
  },
  {
    "index": 6100,
    "file": "img/IMG_6100.webp"
  },
  {
    "index": 6101,
    "file": "img/IMG_6101.webp"
  },
  {
    "index": 6102,
    "file": "img/IMG_6102.webp"
  },
  {
    "index": 6103,
    "file": "img/IMG_6103.webp"
  },
  {
    "index": 6104,
    "file": "img/IMG_6104.webp"
  },
  {
    "index": 6105,
    "file": "img/IMG_6105.webp"
  },
  {
    "index": 6106,
    "file": "img/IMG_6106.webp"
  },
  {
    "index": 6107,
    "file": "img/IMG_6107.webp"
  },
  {
    "index": 6108,
    "file": "img/IMG_6108.webp"
  },
  {
    "index": 6109,
    "file": "img/IMG_6109.webp"
  },
  {
    "index": 6110,
    "file": "img/IMG_6110.webp"
  },
  {
    "index": 6111,
    "file": "img/IMG_6111.webp"
  },
  {
    "index": 6112,
    "file": "img/IMG_6112.webp"
  },
  {
    "index": 6113,
    "file": "img/IMG_6113.webp"
  },
  {
    "index": 6114,
    "file": "img/IMG_6114.webp"
  },
  {
    "index": 6115,
    "file": "img/IMG_6115.webp"
  },
  {
    "index": 6116,
    "file": "img/IMG_6116.webp"
  },
  {
    "index": 6117,
    "file": "img/IMG_6117.webp"
  },
  {
    "index": 6118,
    "file": "img/IMG_6118.webp"
  },
  {
    "index": 6119,
    "file": "img/IMG_6119.webp"
  },
  {
    "index": 6120,
    "file": "img/IMG_6120.webp"
  },
  {
    "index": 6121,
    "file": "img/IMG_6121.webp"
  },
  {
    "index": 6122,
    "file": "img/IMG_6122.webp"
  },
  {
    "index": 6123,
    "file": "img/IMG_6123.webp"
  },
  {
    "index": 6124,
    "file": "img/IMG_6124.webp"
  },
  {
    "index": 6125,
    "file": "img/IMG_6125.webp"
  },
  {
    "index": 6126,
    "file": "img/IMG_6126.webp"
  },
  {
    "index": 6127,
    "file": "img/IMG_6127.webp"
  },
  {
    "index": 6128,
    "file": "img/IMG_6128.webp"
  },
  {
    "index": 6129,
    "file": "img/IMG_6129.webp"
  },
  {
    "index": 6130,
    "file": "img/IMG_6130.webp"
  }
];
const photos = [];
photoCatalog.forEach(({index, file}) => { photos[index] = file; });
const visiblePhotoIndexes = photoCatalog.map(photo => photo.index);
const photoNumber = index => visiblePhotoIndexes.indexOf(index) + 1;

// Miniatura (300 px) para la cuadrícula; la foto completa se usa en el visor y la descarga
const thumbOf = (p) => p.replace(/([^/]+)$/, 'thumb/$1');
const fileOf = (p) => p.split('/').pop().replace('.webp', '').replace(/_(IA|CORREGIDA|EDITADA)$/, '');

// ── Configuración del evento (único lugar para cambiar datos del contrato) ──
const CONFIG = {
    slug:               'boda-jennifer-carlos',
    nombre:             (window.EVENT_CONFIG && window.EVENT_CONFIG.nombre)             || 'Jennifer & Carlos',
    telefono:           (window.EVENT_CONFIG && window.EVENT_CONFIG.telefono)           || '',
    fechaEvento:        (window.EVENT_CONFIG && window.EVENT_CONFIG.fechaEvento)        || new Date(2026, 10, 28, 13, 0, 0),
    limiteImpresion:    200,
    limiteInvitacion:   1,
    costoFotoAdicional: (window.EVENT_CONFIG && window.EVENT_CONFIG.costoFotoAdicional) || 15,
};

const STORAGE_KEY = 'boda_jennifer_carlos_photo_selections';
const KEY_FILTER   = 'jc_filter';
const KEY_SCROLL   = 'jc_scroll';
const KEY_LAST     = 'jc_last_photo';
const LIMITES = {
    impresion: CONFIG.limiteImpresion,
    invitacion: CONFIG.limiteInvitacion
};
const COSTO_FOTO_ADICIONAL = CONFIG.costoFotoAdicional;

let photoSelections = {};
let currentPhotoIndex = null;
let currentFilter = 'all';
let touchStartX = 0;
let touchStartY = 0;
let scrollPositionBeforeModal = 0;
let scrollSaveTimer = null;
let modalOpen = false;

// ========================================
// LOCAL STORAGE FUNCTIONS
// ========================================
function mostrarBannerSinSeleccion() {
    if (document.getElementById('banner-sin-sel')) return;
    if (visiblePhotoIndexes.some(index => { const sel = photoSelections[index]; return sel && (sel.ampliacion || sel.impresion || sel.invitacion || sel.descartada); })) return;
    if (CONFIG.fechaEvento > new Date()) return;
    const banner = document.createElement('div');
    banner.id = 'banner-sin-sel';
    banner.style.cssText = 'background:#78350f;color:#fcd34d;text-align:center;padding:12px 20px;font-size:.88rem;position:sticky;top:0;z-index:200;line-height:1.5;';
    banner.innerHTML = '📸 <strong>¡Tus fotos están listas!</strong> Aún no has seleccionado ninguna foto. ¡Empieza ahora! <button onclick="this.parentElement.remove()" style="margin-left:12px;background:transparent;border:1px solid #fcd34d;color:#fcd34d;padding:1px 8px;border-radius:4px;cursor:pointer;font-size:.85rem;">×</button>';
    document.body.insertBefore(banner, document.body.firstChild);
}

function loadSelections() {
    // Carga inmediata desde localStorage; selector-sb.js trae después la verdad de Supabase
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) photoSelections = JSON.parse(saved);
    } catch(e) { photoSelections = {}; }
}

function saveSelections() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(photoSelections));
    } catch(e) {
        showToast('Error al guardar. Verifica el espacio del navegador.', 'error');
    }
}

function normalizeSelection(sel) {
    return {
        ampliacion: !!(sel && sel.ampliacion),
        impresion: !!(sel && sel.impresion),
        invitacion: !!(sel && sel.invitacion),
        descartada: !!(sel && sel.descartada)
    };
}

function hasAnySelection(sel) {
    const n = normalizeSelection(sel);
    return n.ampliacion || n.impresion || n.invitacion || n.descartada;
}

function selectionsAreEqual(a, b) {
    const x = normalizeSelection(a), y = normalizeSelection(b);
    return x.ampliacion === y.ampliacion && x.impresion === y.impresion
        && x.invitacion === y.invitacion && x.descartada === y.descartada;
}

// Aplica la selección de una foto; solo sincroniza con Supabase si cambió
function setPhotoSelection(idx, sel) {
    const next = normalizeSelection(sel);
    if (selectionsAreEqual(photoSelections[idx], next)) { saveSelections(); return false; }
    if (hasAnySelection(next)) photoSelections[idx] = next;
    else delete photoSelections[idx];
    persistPhoto(idx);
    return true;
}

// Guarda (o quita) una sola foto en Supabase vía selector-sb.js
function persistPhoto(idx) {
    saveSelections();
    const sel = photoSelections[idx];
    if (sel && (sel.ampliacion || sel.impresion || sel.invitacion || sel.descartada)) {
        if (window.sbSaveSelection) window.sbSaveSelection(Number(idx), sel);
    } else if (window.sbDeleteSelection) {
        window.sbDeleteSelection(Number(idx));
    }
}

function swipeSaveAndNext() {
    if (currentPhotoIndex === null) return;
    const selectedCategories = {};
    let anySelected = false;
    document.querySelectorAll('.option-btn').forEach(btn => {
        selectedCategories[btn.dataset.category] = btn.classList.contains('selected');
        if (btn.classList.contains('selected')) anySelected = true;
    });
    setPhotoSelection(currentPhotoIndex, selectedCategories);
    updateCard(currentPhotoIndex);
    updateStats();
    updateFilterButtons();
    navigatePhoto('next');
    showToast('Guardado ✓', 'success');
}

function swipeClearAndNext() {
    if (currentPhotoIndex === null) return;
    const idx = currentPhotoIndex;
    if (photoSelections[idx]) {
        setPhotoSelection(idx, {});
        updateCard(idx);
        updateStats();
        updateFilterButtons();
    }
    document.querySelectorAll('.option-btn').forEach(btn => btn.classList.remove('selected'));
    navigatePhoto('next');
    showToast('Selección quitada', 'success');
}

async function clearAllSelections() {
    if (confirm('¿Estás seguro de que quieres borrar TODAS las selecciones? Esta acción no se puede deshacer.')) {
        if (window.sbDeleteAll) await window.sbDeleteAll();
        photoSelections = {};
        saveSelections();
        renderGallery();
        setupLazyLoad();
        updateStats();
        updateFilterButtons();
        showToast('Todas las selecciones han sido eliminadas', 'success');
    }
}

// ========================================
// STATS FUNCTIONS
// ========================================
function getStats() {
    const stats = {
        ampliacion: 0,
        impresion: 0,
        invitacion: 0,
        descartada: 0,
        sinClasificar: visiblePhotoIndexes.length
    };

    Object.entries(photoSelections).forEach(([index, selection]) => {
        if (!photos[index]) return;
        if (selection.ampliacion) stats.ampliacion++;
        if (selection.impresion) stats.impresion++;
        if (selection.invitacion) stats.invitacion++;
        if (selection.descartada) stats.descartada++;
    });

    stats.sinClasificar = visiblePhotoIndexes.filter(index => {
        const selection = photoSelections[index] || {};
        return !selection.ampliacion && !selection.impresion && !selection.invitacion && !selection.descartada;
    }).length;

    return stats;
}

function updateStats() {
    const stats = getStats();

    document.getElementById('countImpresion').textContent =
        LIMITES.impresion ? `${stats.impresion}/${LIMITES.impresion}` : stats.impresion;
    const countAmp = document.getElementById('countAmpliacion');
    if (countAmp) countAmp.textContent = stats.ampliacion;
    document.getElementById('countInvitacion').textContent = `${stats.invitacion}/${LIMITES.invitacion}`;
    document.getElementById('countDescartada').textContent = stats.descartada;
    document.getElementById('countSinClasificar').textContent = stats.sinClasificar;

    const fotosAdicionales = Math.max(0, stats.impresion - LIMITES.impresion);
    const costoExtra = fotosAdicionales * COSTO_FOTO_ADICIONAL;

    const extraCostDisplay = document.getElementById('extraCostDisplay');
    if (extraCostDisplay) {
        if (fotosAdicionales > 0) {
            extraCostDisplay.style.display = 'block';
            document.getElementById('extraCostAmount').textContent = `$${costoExtra} MXN`;
            document.getElementById('extraCostDetail').textContent = `${fotosAdicionales} foto${fotosAdicionales > 1 ? 's' : ''} adicional${fotosAdicionales > 1 ? 'es' : ''} x $${COSTO_FOTO_ADICIONAL}`;
        } else {
            extraCostDisplay.style.display = 'none';
        }
    }

    const impresionCard = document.querySelector('.stat-card.impresion');
    if (impresionCard) {
        if (stats.impresion > LIMITES.impresion) {
            impresionCard.style.borderColor = '#ff9800';
            impresionCard.style.backgroundColor = 'rgba(255, 152, 0, 0.1)';
        } else if (stats.impresion === LIMITES.impresion) {
            impresionCard.style.borderColor = '#4caf50';
            impresionCard.style.backgroundColor = 'rgba(76, 175, 80, 0.1)';
        } else {
            impresionCard.style.borderColor = '';
            impresionCard.style.backgroundColor = '';
        }
    }
}

// ========================================
// GALLERY FUNCTIONS
// ========================================
function renderGallery() {
    const grid = document.getElementById('photosGrid');
    if (!grid) return;

    grid.innerHTML = '';

    if (visiblePhotoIndexes.length === 0) {
        grid.innerHTML = '<div class="no-photos-message">Las fotos estarán disponibles después del evento (21 de noviembre de 2026)</div>';
        return;
    }

    photos.forEach((photo, index) => {
        const selection = photoSelections[index] || {};
        const hasAny = selection.ampliacion || selection.impresion || selection.invitacion || selection.descartada;

        const card = document.createElement('div');
        card.className = 'photo-card';
        card.dataset.index = index;

        if (selection.descartada) {
            card.classList.add('has-descartada');
        } else {
            const categories = [];
            if (selection.ampliacion) categories.push('ampliacion');
            if (selection.impresion) categories.push('impresion');
            if (selection.invitacion) categories.push('invitacion');
            if (categories.length > 1) card.classList.add('has-multiple');
            else if (categories.length === 1) card.classList.add(`has-${categories[0]}`);
        }

        let badgesHTML = '';
        if (hasAny) {
            badgesHTML = '<div class="photo-badges">';
            if (selection.ampliacion) badgesHTML += '<span class="badge badge-ampliacion">🖼️ Ampliación</span>';
            if (selection.impresion) badgesHTML += '<span class="badge badge-impresion">📸 Impresión</span>';
            if (selection.invitacion) badgesHTML += '<span class="badge badge-invitacion">🖼️ Ampliación</span>';
            if (selection.descartada) badgesHTML += '<span class="badge badge-descartada">❌ Descartada</span>';
            badgesHTML += '</div>';
        }

        const displayNumber = `Foto ${photoNumber(index)}`;
        const mediaHTML = `
            <div class="photo-image-container">
                <img data-src="${thumbOf(photo)}" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'/%3E" alt="${displayNumber}" class="lazy-img">
            </div>
        `;

        card.innerHTML = `
            ${mediaHTML}
            <div class="photo-number">${displayNumber}</div>
            ${badgesHTML}
        `;

        card.addEventListener('click', () => openModal(index));
        grid.appendChild(card);
    });

    applyFilter();
}

// ========================================
// LAZY LOADER CON COLA (máx 4 concurrentes)
// ========================================
let lazyObserver = null;
let lazyQueue = [];
let lazyActive = 0;
const LAZY_MAX = 4;

function lazyLoadNext() {
    while (lazyActive < LAZY_MAX && lazyQueue.length > 0) {
        const img = lazyQueue.shift();
        if (!img.dataset.src || img.classList.contains('lazy-loaded')) continue;
        lazyActive++;
        img.onload = img.onerror = () => { lazyActive--; lazyLoadNext(); };
        img.src = img.dataset.src;
        img.classList.add('lazy-loaded');
    }
}

function setupLazyLoad() {
    if (lazyObserver) lazyObserver.disconnect();
    lazyQueue = [];
    lazyActive = 0;

    lazyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                lazyObserver.unobserve(img);
                if (!img.classList.contains('lazy-loaded')) {
                    lazyQueue.push(img);
                    lazyLoadNext();
                }
            }
        });
    }, { rootMargin: '300px 0px' });

    document.querySelectorAll('img.lazy-img:not(.lazy-loaded)').forEach(img => {
        lazyObserver.observe(img);
    });
}

// ========================================
// FILTER FUNCTIONS
// ========================================
function applyFilter() {
    const cards = document.querySelectorAll('.photo-card');
    cards.forEach(card => {
        const index = parseInt(card.dataset.index);
        const selection = photoSelections[index] || {};
        let show = false;
        switch (currentFilter) {
            case 'all': show = true; break;
            case 'ampliacion': show = selection.ampliacion === true; break;
            case 'impresion': show = selection.impresion === true; break;
            case 'invitacion': show = selection.invitacion === true; break;
            case 'descartada': show = selection.descartada === true; break;
            case 'sin-clasificar': show = !selection.ampliacion && !selection.impresion && !selection.invitacion && !selection.descartada; break;
        }
        card.classList.toggle('hidden', !show);
    });
}

function setFilter(filter) {
    currentFilter = filter;
    applyFilter();
    document.querySelectorAll('.btn-filter').forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.querySelector(`[data-filter="${filter}"]`);
    if (activeBtn) activeBtn.classList.add('active');
    try { localStorage.setItem(KEY_FILTER, filter); } catch (e) {}
}

function updateFilterButtons() {
    const stats = getStats();
    const btnAll = document.getElementById('btnFilterAll');
    const btnImpresion = document.getElementById('btnFilterImpresion');
    const btnInvitacion = document.getElementById('btnFilterInvitacion');
    const btnDescartada = document.getElementById('btnFilterDescartada');
    const btnSinClasificar = document.getElementById('btnFilterSinClasificar');

    if (btnAll) btnAll.textContent = `Todas (${visiblePhotoIndexes.length})`;
    const btnAmpliacion = document.getElementById('btnFilterAmpliacion');
    if (btnAmpliacion) btnAmpliacion.textContent = `Ampliación (${stats.ampliacion})`;
    if (btnImpresion) btnImpresion.textContent = `Impresión (${stats.impresion})`;
    if (btnInvitacion) btnInvitacion.textContent = `Ampliación (${stats.invitacion})`;
    if (btnDescartada) btnDescartada.textContent = `Descartadas (${stats.descartada})`;
    if (btnSinClasificar) btnSinClasificar.textContent = `Sin Clasificar (${stats.sinClasificar})`;
}

// ========================================
// MODAL FUNCTIONS
// ========================================
function openModal(index) {
    if (!photos[index]) return;
    currentPhotoIndex = index;
    try { localStorage.setItem(KEY_LAST, index); } catch (e) {}
    const modal = document.getElementById('photoModal');
    const modalPhotoNumber = document.getElementById('modalPhotoNumber');

    const photo = photos[index];
    const displayNumber = `Foto ${photoNumber(index)}`;

    modalPhotoNumber.textContent = displayNumber;
    document.getElementById('modalImage').src = photo;
    document.getElementById('modalImage').alt = displayNumber;

    const selection = photoSelections[index] || {};
    document.querySelectorAll('.option-btn').forEach(btn => {
        const category = btn.dataset.category;
        btn.classList.toggle('selected', selection[category] === true);
    });

    modal.classList.add('active');
    updateNavigationButtons();
    modalOpen = true;
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('photoModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
    modalOpen = false;
    currentPhotoIndex = null;
}

function navigatePhoto(direction) {
    if (currentPhotoIndex === null) return;
    const position = visiblePhotoIndexes.indexOf(currentPhotoIndex);
    if (position < 0 || !visiblePhotoIndexes.length) return;
    const step = direction === 'next' ? 1 : -1;
    const newIndex = visiblePhotoIndexes[(position + step + visiblePhotoIndexes.length) % visiblePhotoIndexes.length];
    saveCurrentSelections();
    openModal(newIndex);
}

function saveCurrentSelections() {
    if (currentPhotoIndex === null) return;
    const selectedCategories = {};
    let anySelected = false;
    document.querySelectorAll(".option-btn").forEach(btn => {
        const category = btn.dataset.category;
        const isSelected = btn.classList.contains("selected");
        selectedCategories[category] = isSelected;
        if (isSelected) anySelected = true;
    });
    setPhotoSelection(currentPhotoIndex, selectedCategories);
    updateStats();
    updateFilterButtons();
}

function updateNavigationButtons() {
    const btnPrev = document.getElementById("btnPrevPhoto");
    const btnNext = document.getElementById("btnNextPhoto");
    if (btnPrev && btnNext) {
        btnPrev.disabled = false;
        btnNext.disabled = false;
    }
}

function updateCard(index) {
    const card = document.querySelector(`.photo-card[data-index="${index}"]`);
    if (!card) return;
    const selection = photoSelections[index] || {};
    const hasAny = selection.ampliacion || selection.impresion || selection.invitacion || selection.descartada;
    card.className = 'photo-card';
    if (selection.descartada) {
        card.classList.add('has-descartada');
    } else {
        const cats = [];
        if (selection.ampliacion) cats.push('ampliacion');
        if (selection.impresion) cats.push('impresion');
        if (selection.invitacion) cats.push('invitacion');
        if (cats.length > 1) card.classList.add('has-multiple');
        else if (cats.length === 1) card.classList.add(`has-${cats[0]}`);
    }
    const existing = card.querySelector('.photo-badges');
    if (existing) existing.remove();
    if (hasAny) {
        const badges = document.createElement('div');
        badges.className = 'photo-badges';
        if (selection.ampliacion) badges.innerHTML += '<span class="badge badge-ampliacion">🖼️ Ampliación</span>';
            if (selection.impresion) badges.innerHTML += '<span class="badge badge-impresion">📸 Impresión</span>';
        if (selection.invitacion) badges.innerHTML += '<span class="badge badge-invitacion">🖼️ Ampliación</span>';
        if (selection.descartada) badges.innerHTML += '<span class="badge badge-descartada">❌ Descartada</span>';
        card.appendChild(badges);
    }
    let show = false;
    switch (currentFilter) {
        case 'all': show = true; break;
        case 'ampliacion': show = selection.ampliacion === true; break;
            case 'impresion': show = selection.impresion === true; break;
        case 'invitacion': show = selection.invitacion === true; break;
        case 'descartada': show = selection.descartada === true; break;
        case 'sin-clasificar': show = !selection.ampliacion && !selection.impresion && !selection.invitacion && !selection.descartada; break;
    }
    card.classList.toggle('hidden', !show);
}

function deleteCurrentSelection() {
    if (currentPhotoIndex === null) return;
    if (!confirm('¿Borrar la selección de esta foto? Se sincronizará con todos los dispositivos.')) return;
    const idx = currentPhotoIndex;
    setPhotoSelection(idx, {});
    document.querySelectorAll('.option-btn').forEach(btn => btn.classList.remove('selected'));
    updateCard(idx);
    updateStats();
    updateFilterButtons();
    closeModal();
    showToast('Selección borrada', 'success');
}

function saveModalSelection() {
    if (currentPhotoIndex === null) return;
    const selectedCategories = {};
    let anySelected = false;
    document.querySelectorAll('.option-btn').forEach(btn => {
        const category = btn.dataset.category;
        const isSelected = btn.classList.contains('selected');
        selectedCategories[category] = isSelected;
        if (isSelected) anySelected = true;
    });
    setPhotoSelection(currentPhotoIndex, selectedCategories);
    updateCard(currentPhotoIndex);
    updateStats();
    updateFilterButtons();
    closeModal();
    showToast('Selección guardada correctamente', 'success');
}

// ========================================
// EXPORT FUNCTIONS
// ========================================
function generateTextSummary(detalle = false) {
    const stats = getStats();
    const fotosAdicionales = Math.max(0, stats.impresion - LIMITES.impresion);
    const costoExtra = fotosAdicionales * COSTO_FOTO_ADICIONAL;

    let summary = '💍 SELECCIÓN DE FOTOS - BODA JENNIFER & CARLOS\n';
    summary += '═══════════════════════════════════════════════════\n\n';
    summary += `📋 SEGÚN CONTRATO:\n`;
    summary += `   📸 Impresión incluida: ${LIMITES.impresion} fotos\n\n`;
    summary += `📊 RESUMEN ACTUAL:\n`;
    summary += `   Total de fotos disponibles: ${visiblePhotoIndexes.length}\n`;
    summary += `   📸 Para impresión: ${stats.impresion}/${LIMITES.impresion} ${stats.impresion === LIMITES.impresion ? '✓' : stats.impresion > LIMITES.impresion ? '⚠️ ADICIONALES' : ''}\n`;
    summary += `   🖼️ Para ampliación: ${stats.invitacion}/${LIMITES.invitacion}\n`;
    summary += `   ❌ Descartadas: ${stats.descartada}\n`;
    summary += `   ⭕ Sin clasificar: ${stats.sinClasificar}\n\n`;

    if (fotosAdicionales > 0) {
        summary += `💰 COSTO ADICIONAL:\n`;
        summary += `   Fotos adicionales: ${fotosAdicionales}\n`;
        summary += `   Costo por foto: $${COSTO_FOTO_ADICIONAL} MXN\n`;
        summary += `   TOTAL ADICIONAL: $${costoExtra} MXN\n\n`;
    }

    if (detalle) {
        const lista = (cat) => photos.map((p, i) => ({ p, i }))
            .filter(({ i }) => photoSelections[i] && photoSelections[i][cat])
            .map(({ p, i }) => `   Foto ${photoNumber(i)} (${fileOf(p)})`).join('\n') || '   (ninguna)';
        summary += `🖼️ FOTOS PARA AMPLIACIÓN:\n${lista('ampliacion')}\n\n`;
        summary += `📸 FOTOS PARA IMPRESIÓN:\n${lista('impresion')}\n\n`;
        summary += `🖼️ FOTO PARA AMPLIACIÓN:\n${lista('invitacion')}\n\n`;
    }
    summary += `\n📅 Generado el: ${new Date().toLocaleString('es-MX')}\n`;
    return summary;
}

function copyToClipboard() {
    const summary = generateTextSummary();
    navigator.clipboard.writeText(summary).then(() => {
        showToast('Resumen copiado al portapapeles', 'success');
    }).catch(() => {
        showToast('No se pudo copiar. Selecciona el texto manualmente.', 'error');
    });
}

// ========================================
// TOAST NOTIFICATION
// ========================================
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.className = `toast ${type}`;
    setTimeout(() => { toast.classList.add('show'); }, 100);
    setTimeout(() => { toast.classList.remove('show'); }, 3000);
}

// ========================================
// EVENT LISTENERS
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    renderGallery();
    setupLazyLoad();
    updateStats();
    updateFilterButtons();
    loadSelections();

    const savedFilter = localStorage.getItem(KEY_FILTER);
    if (savedFilter) setFilter(savedFilter);
    const savedScroll = parseInt(localStorage.getItem(KEY_SCROLL) || '0');
    if (savedScroll > 0) {
        requestAnimationFrame(() => requestAnimationFrame(() => window.scrollTo(0, savedScroll)));
    }

    document.getElementById('btnFilterAll')?.addEventListener('click', () => setFilter('all'));
    document.getElementById('btnFilterAmpliacion')?.addEventListener('click', () => setFilter('ampliacion'));
    document.getElementById('btnFilterImpresion')?.addEventListener('click', () => setFilter('impresion'));
    [['btnFilterAll','all'],['btnFilterAmpliacion','ampliacion'],['btnFilterImpresion','impresion'],['btnFilterInvitacion','invitacion'],['btnFilterDescartada','descartada'],['btnFilterSinClasificar','sin-clasificar']]
        .forEach(([id, f]) => { const b = document.getElementById(id); if (b) b.dataset.filter = f; });
    document.getElementById('btnDeleteSelection')?.addEventListener('click', deleteCurrentSelection);
    document.getElementById('btnFilterInvitacion')?.addEventListener('click', () => setFilter('invitacion'));
    document.getElementById('btnFilterDescartada')?.addEventListener('click', () => setFilter('descartada'));
    document.getElementById('btnFilterSinClasificar')?.addEventListener('click', () => setFilter('sin-clasificar'));

    document.getElementById('btnExport')?.addEventListener('click', () => {
        const text = generateTextSummary(true);
        const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
        const url  = URL.createObjectURL(blob);
        const a    = document.createElement('a');
        a.href     = url;
        a.download = 'seleccion-fotos-jennifer-carlos.txt';
        a.click();
        URL.revokeObjectURL(url);
    });
    document.getElementById('btnShare')?.addEventListener('click', copyToClipboard);
    document.getElementById('btnClear')?.addEventListener('click', clearAllSelections);

    document.querySelector('.modal-close')?.addEventListener('click', closeModal);
    document.getElementById('btnCancelSelection')?.addEventListener('click', closeModal);
    document.getElementById('btnSaveSelection')?.addEventListener('click', saveModalSelection);

    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.addEventListener('click', () => btn.classList.toggle('selected'));
    });

    const photoModal = document.getElementById('photoModal');
    if (photoModal) {
        photoModal.addEventListener('click', (e) => {
            if (e.target.id === 'photoModal') closeModal();
        });
        photoModal.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
        }, { passive: true });
        photoModal.addEventListener('touchend', (e) => {
            const deltaX = e.changedTouches[0].clientX - touchStartX;
            const deltaY = e.changedTouches[0].clientY - touchStartY;
            if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
                if (deltaX > 0) swipeSaveAndNext();
                else swipeClearAndNext();
            }
        }, { passive: true });
    }

    document.getElementById('btnPrevPhoto')?.addEventListener('click', () => navigatePhoto('prev'));
    document.getElementById('btnNextPhoto')?.addEventListener('click', () => navigatePhoto('next'));

    // Sincronización/realtime con Supabase: js/selector-sb.js

    document.addEventListener('keydown', (e) => {
        const modal = document.getElementById('photoModal');
        if (modal && modal.classList.contains('active')) {
            if (e.key === 'Escape') closeModal();
            else if (e.key === 'Enter') saveModalSelection();
            else if (e.key === 'ArrowLeft') navigatePhoto('prev');
            else if (e.key === 'ArrowRight') navigatePhoto('next');
        }
    });
});

window.addEventListener('scroll', () => {
    if (modalOpen) return;
    clearTimeout(scrollSaveTimer);
    scrollSaveTimer = setTimeout(() => {
        try { localStorage.setItem(KEY_SCROLL, window.scrollY); } catch (e) {}
    }, 300);
}, { passive: true });

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        saveSelections();
        try { localStorage.setItem(KEY_SCROLL, window.scrollY); } catch (e) {}
    } else if (typeof window.sbRefreshSelections === 'function') {
        window.sbRefreshSelections();
    }
});

window.addEventListener('beforeunload', () => {
    saveSelections();
    try { localStorage.setItem(KEY_SCROLL, window.scrollY); } catch (e) {}
});

if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
}

// ========================================
// DOWNLOAD FUNCTIONS
// ========================================
async function downloadCurrentPhoto() {
    if (currentPhotoIndex === null) return;
    const url = photos[currentPhotoIndex];
    if (!url) return;
    const filename = fileOf(url) + '.jpg';
    showToast('Descargando...', 'success');
    try {
        const resp = await fetch(url, { mode: 'cors' });
        const blob = await resp.blob();
        let finalBlob = blob;
        if (!blob.type.includes('jpeg') && !blob.type.includes('jpg')) {
            const bmp = await createImageBitmap(blob);
            const canvas = document.createElement('canvas');
            canvas.width = bmp.width; canvas.height = bmp.height;
            canvas.getContext('2d').drawImage(bmp, 0, 0);
            finalBlob = await new Promise(function(res){ canvas.toBlob(res, 'image/jpeg', 0.95); });
        }
        const a = document.createElement('a');
        const objUrl = URL.createObjectURL(finalBlob);
        a.href = objUrl; a.download = filename;
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        setTimeout(function(){ URL.revokeObjectURL(objUrl); }, 2000);
        sbRegistrarVisita('descarga');
        showToast('Descargando ' + filename, 'success');
    } catch(e) {
        window.open(url, '_blank');
        showToast('Abriendo foto...', 'success');
    }
}

function downloadAndClose() {
    downloadCurrentPhoto();
    closeModal();
}

// Inyectar botones de descarga en el modal al cargar
(function injectDownloadButtons(){
    function tryInject(){
        var actions = document.querySelector('.modal-actions');
        if (!actions) return;
        if (document.getElementById('btnDownloadClose')) return;
        var btnDlClose = document.createElement('button');
        btnDlClose.id = 'btnDownloadClose';
        btnDlClose.className = 'btn';
        btnDlClose.textContent = '\u2B07 Descargar y Cerrar';
        btnDlClose.style.cssText = 'background:#6c5ce7;color:#fff;border:none;padding:8px 14px;border-radius:6px;cursor:pointer;font-size:.85rem;margin-right:4px;';
        btnDlClose.addEventListener('click', downloadAndClose);
        var btnDl = document.createElement('button');
        btnDl.id = 'btnDownloadPhoto';
        btnDl.className = 'btn';
        btnDl.textContent = '\u2B07 JPG';
        btnDl.style.cssText = 'background:#0984e3;color:#fff;border:none;padding:8px 14px;border-radius:6px;cursor:pointer;font-size:.85rem;margin-right:4px;';
        btnDl.addEventListener('click', downloadCurrentPhoto);
        actions.insertBefore(btnDlClose, actions.firstChild);
        actions.insertBefore(btnDl, btnDlClose);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tryInject);
    else tryInject();
})();
