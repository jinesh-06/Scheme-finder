export interface StateData {
  name: string;
  nameHi: string;
  districts: { name: string; nameHi: string }[];
}

export const INDIAN_STATES_DISTRICTS: StateData[] = [
  {
    name: 'Andhra Pradesh',
    nameHi: 'आंध्र प्रदेश',
    districts: [
      { name: 'Anantapur', nameHi: 'अनंतपुर' },
      { name: 'Chittoor', nameHi: 'चित्तूर' },
      { name: 'East Godavari', nameHi: 'पूर्वी गोदावरी' },
      { name: 'Guntur', nameHi: 'गुंटूर' },
      { name: 'Krishna', nameHi: 'कृष्णा' },
      { name: 'Kurnool', nameHi: 'कुरनूल' },
      { name: 'Prakasam', nameHi: 'प्रकाशम' },
      { name: 'Srikakulam', nameHi: 'श्रीकाकुलम' },
      { name: 'Visakhapatnam', nameHi: 'विशाखापट्टनम' },
      { name: 'Vizianagaram', nameHi: 'विजयनगरम' },
      { name: 'West Godavari', nameHi: 'पश्चिम गोदावरी' },
      { name: 'YSR Kadapa', nameHi: 'वाईएसआर कडपा' }
    ]
  },
  {
    name: 'Assam',
    nameHi: 'असम',
    districts: [
      { name: 'Baksa', nameHi: 'बक्सा' },
      { name: 'Barpeta', nameHi: 'बरपेटा' },
      { name: 'Cachar', nameHi: 'कछार' },
      { name: 'Dibrugarh', nameHi: 'डिब्रूगढ़' },
      { name: 'Guwahati / Kamrup Metro', nameHi: 'गुवाहाटी / कामरूप मेट्रो' },
      { name: 'Jorhat', nameHi: 'जोरहाट' },
      { name: 'Nagaon', nameHi: 'नगांव' },
      { name: 'Silchar', nameHi: 'सिलचर' },
      { name: 'Sonitpur', nameHi: 'सोनितपुर' },
      { name: 'Tinsukia', nameHi: 'तिनसुकिया' }
    ]
  },
  {
    name: 'Bihar',
    nameHi: 'बिहार',
    districts: [
      { name: 'Araria', nameHi: 'अररिया' },
      { name: 'Bhagalpur', nameHi: 'भागलपुर' },
      { name: 'Darbhanga', nameHi: 'दरभंगा' },
      { name: 'Gaya', nameHi: 'गया' },
      { name: 'Muzaffarpur', nameHi: 'मुजफ्फरपुर' },
      { name: 'Nalanda', nameHi: 'नालंदा' },
      { name: 'Patna', nameHi: 'पटना' },
      { name: 'Purnia', nameHi: 'पूर्णिया' },
      { name: 'Rohtas', nameHi: 'रोहतास' },
      { name: 'Samastipur', nameHi: 'समस्तीपुर' },
      { name: 'Saran / Chhapra', nameHi: 'सारण / छपरा' },
      { name: 'Vaishali', nameHi: 'वैशाली' }
    ]
  },
  {
    name: 'Delhi (NCT)',
    nameHi: 'दिल्ली (एनसीटी)',
    districts: [
      { name: 'Central Delhi', nameHi: 'मध्य दिल्ली' },
      { name: 'East Delhi', nameHi: 'पूर्वी दिल्ली' },
      { name: 'New Delhi', nameHi: 'नई दिल्ली' },
      { name: 'North Delhi', nameHi: 'उत्तर दिल्ली' },
      { name: 'North East Delhi', nameHi: 'उत्तर पूर्वी दिल्ली' },
      { name: 'North West Delhi', nameHi: 'उत्तर पश्चिम दिल्ली' },
      { name: 'Shahdara', nameHi: 'शाहदरा' },
      { name: 'South Delhi', nameHi: 'दक्षिण दिल्ली' },
      { name: 'South East Delhi', nameHi: 'दक्षिण पूर्व दिल्ली' },
      { name: 'South West Delhi', nameHi: 'दक्षिण पश्चिम दिल्ली' },
      { name: 'West Delhi', nameHi: 'पश्चिम दिल्ली' }
    ]
  },
  {
    name: 'Gujarat',
    nameHi: 'गुजरात',
    districts: [
      { name: 'Ahmedabad', nameHi: 'अहमदाबाद' },
      { name: 'Amreli', nameHi: 'अमरेली' },
      { name: 'Anand', nameHi: 'आनंद' },
      { name: 'Bhavnagar', nameHi: 'भावनगर' },
      { name: 'Gandhinagar', nameHi: 'गांधीनगर' },
      { name: 'Jamnagar', nameHi: 'जामनगर' },
      { name: 'Kutch', nameHi: 'कच्छ' },
      { name: 'Mehsana', nameHi: 'मेहसाणा' },
      { name: 'Rajkot', nameHi: 'राजकोट' },
      { name: 'Surat', nameHi: 'सूरत' },
      { name: 'Vadodara', nameHi: 'वडोदरा' },
      { name: 'Valsad', nameHi: 'वलसाड' }
    ]
  },
  {
    name: 'Haryana',
    nameHi: 'हरियाणा',
    districts: [
      { name: 'Ambala', nameHi: 'अंबाला' },
      { name: 'Faridabad', nameHi: 'फरीदाबाद' },
      { name: 'Gurugram', nameHi: 'गुरुग्राम' },
      { name: 'Hisar', nameHi: 'हिसार' },
      { name: 'Karnal', nameHi: 'करनाल' },
      { name: 'Panipat', nameHi: 'पानीपत' },
      { name: 'Rohtak', nameHi: 'रोहतक' },
      { name: 'Sonipat', nameHi: 'सोनीपत' }
    ]
  },
  {
    name: 'Karnataka',
    nameHi: 'कर्नाटक',
    districts: [
      { name: 'Bengaluru Urban', nameHi: 'बेंगलुरु शहरी' },
      { name: 'Bengaluru Rural', nameHi: 'बेंगलुरु ग्रामीण' },
      { name: 'Belagavi', nameHi: 'बेलगावी' },
      { name: 'Ballari', nameHi: 'बल्लारी' },
      { name: 'Dakshina Kannada / Mangalore', nameHi: 'दक्षिण कन्नड़ / मंगलौर' },
      { name: 'Dharwad / Hubli', nameHi: 'धारवाड़ / हुबली' },
      { name: 'Kalaburagi', nameHi: 'कलबुर्गी' },
      { name: 'Mysuru', nameHi: 'मैसूरु' },
      { name: 'Shivamogga', nameHi: 'शिवमोग्गा' },
      { name: 'Tumakuru', nameHi: 'तुमकुरु' }
    ]
  },
  {
    name: 'Kerala',
    nameHi: 'केरल',
    districts: [
      { name: 'Alappuzha', nameHi: 'अलप्पुझा' },
      { name: 'Ernakulam / Kochi', nameHi: 'एर्नाकुलम / कोच्चि' },
      { name: 'Idukki', nameHi: 'इडुक्की' },
      { name: 'Kannur', nameHi: 'कन्नूर' },
      { name: 'Kollam', nameHi: 'कोल्लम' },
      { name: 'Kottayam', nameHi: 'कोट्टायम' },
      { name: 'Kozhikode', nameHi: 'कोझिकोड' },
      { name: 'Malappuram', nameHi: 'मलप्पुरम' },
      { name: 'Palakkad', nameHi: 'पालक्काड़' },
      { name: 'Thiruvananthapuram', nameHi: 'तिरुवनंतपुरम' },
      { name: 'Thrissur', nameHi: 'त्रिशूर' }
    ]
  },
  {
    name: 'Madhya Pradesh',
    nameHi: 'मध्य प्रदेश',
    districts: [
      { name: 'Bhopal', nameHi: 'भोपाल' },
      { name: 'Chhindwara', nameHi: 'छिंदवाड़ा' },
      { name: 'Gwalior', nameHi: 'ग्वालियर' },
      { name: 'Indore', nameHi: 'इंदौर' },
      { name: 'Jabalpur', nameHi: 'जबलपुर' },
      { name: 'Rewa', nameHi: 'रीवा' },
      { name: 'Sagar', nameHi: 'सागर' },
      { name: 'Satna', nameHi: 'सतना' },
      { name: 'Ujjain', nameHi: 'उज्जैन' }
    ]
  },
  {
    name: 'Maharashtra',
    nameHi: 'महाराष्ट्र',
    districts: [
      { name: 'Ahmednagar', nameHi: 'अहमदनगर' },
      { name: 'Amravati', nameHi: 'अमरावती' },
      { name: 'Aurangabad / Chhatrapati Sambhajinagar', nameHi: 'छत्रपति संभाजीनगर' },
      { name: 'Kolhapur', nameHi: 'कोल्हापुर' },
      { name: 'Mumbai City', nameHi: 'मुंबई शहर' },
      { name: 'Mumbai Suburban', nameHi: 'मुंबई उपनगर' },
      { name: 'Nagpur', nameHi: 'नागपुर' },
      { name: 'Nashik', nameHi: 'नासिक' },
      { name: 'Pune', nameHi: 'पुणे' },
      { name: 'Solapur', nameHi: 'सोलापुर' },
      { name: 'Thane', nameHi: 'ठाणे' }
    ]
  },
  {
    name: 'Odisha',
    nameHi: 'ओडिशा',
    districts: [
      { name: 'Balasore', nameHi: 'बालासोर' },
      { name: 'Bhadrak', nameHi: 'भद्रक' },
      { name: 'Cuttack', nameHi: 'कटक' },
      { name: 'Ganjam', nameHi: 'गंजम' },
      { name: 'Khordha / Bhubaneswar', nameHi: 'खोर्धा / भुवनेश्वर' },
      { name: 'Mayurbhanj', nameHi: 'मयूरभंज' },
      { name: 'Puri', nameHi: 'पुरी' },
      { name: 'Rourkela / Sundargarh', nameHi: 'राउरकेला / सुंदरगढ़' },
      { name: 'Sambalpur', nameHi: 'संबलपुर' }
    ]
  },
  {
    name: 'Punjab',
    nameHi: 'पंजाब',
    districts: [
      { name: 'Amritsar', nameHi: 'अमृतसर' },
      { name: 'Bathinda', nameHi: 'बठिंडा' },
      { name: 'Firozpur', nameHi: 'फिरोजपुर' },
      { name: 'Jalandhar', nameHi: 'जालंधर' },
      { name: 'Ludhiana', nameHi: 'लुधियाना' },
      { name: 'Patiala', nameHi: 'पटियाला' },
      { name: 'SAS Nagar / Mohali', nameHi: 'मोहाली' }
    ]
  },
  {
    name: 'Rajasthan',
    nameHi: 'राजस्थान',
    districts: [
      { name: 'Ajmer', nameHi: 'अजमेर' },
      { name: 'Alwar', nameHi: 'अलवर' },
      { name: 'Bikaner', nameHi: 'बीकानेर' },
      { name: 'Jaipur', nameHi: 'जयपुर' },
      { name: 'Jodhpur', nameHi: 'जोधपुर' },
      { name: 'Kota', nameHi: 'कोटा' },
      { name: 'Nagaur', nameHi: 'नागौर' },
      { name: 'Sikar', nameHi: 'सीकर' },
      { name: 'Udaipur', nameHi: 'उदयपुर' }
    ]
  },
  {
    name: 'Tamil Nadu',
    nameHi: 'तमिलनाडु',
    districts: [
      { name: 'Chennai', nameHi: 'चेन्नई' },
      { name: 'Coimbatore', nameHi: 'कोयंबटूर' },
      { name: 'Cuddalore', nameHi: 'कुड्डालोर' },
      { name: 'Dindigul', nameHi: 'डिंडीगुल' },
      { name: 'Erode', nameHi: 'इरोड' },
      { name: 'Madurai', nameHi: 'मदुरै' },
      { name: 'Salem', nameHi: 'सेलम' },
      { name: 'Thanjavur', nameHi: 'तंजावुर' },
      { name: 'Tiruchirappalli', nameHi: 'तिरुचिरापल्ली' },
      { name: 'Tirunelveli', nameHi: 'तिरुनेलवेली' },
      { name: 'Vellore', nameHi: 'वेल्लोर' }
    ]
  },
  {
    name: 'Telangana',
    nameHi: 'तेलंगाना',
    districts: [
      { name: 'Hyderabad', nameHi: 'हैदराबाद' },
      { name: 'Karimnagar', nameHi: 'करीमनगर' },
      { name: 'Khammam', nameHi: 'खम्मम' },
      { name: 'Mahabubnagar', nameHi: 'महबूबनगर' },
      { name: 'Medchal-Malkajgiri', nameHi: 'मेडचल-मलकाजगिरि' },
      { name: 'Nalgonda', nameHi: 'नलगोंडा' },
      { name: 'Nizamabad', nameHi: 'निजामाबाद' },
      { name: 'Rangareddy', nameHi: 'रंगारेड्डी' },
      { name: 'Warangal', nameHi: 'वारंगल' }
    ]
  },
  {
    name: 'Uttar Pradesh',
    nameHi: 'उत्तर प्रदेश',
    districts: [
      { name: 'Agra', nameHi: 'आगरा' },
      { name: 'Aligarh', nameHi: 'अलीगढ़' },
      { name: 'Ayodhya / Faizabad', nameHi: 'अयोध्या' },
      { name: 'Bareilly', nameHi: 'बरेली' },
      { name: 'Gorakhpur', nameHi: 'गोरखपुर' },
      { name: 'Ghaziabad', nameHi: 'गाजियाबाद' },
      { name: 'Gautam Buddha Nagar / Noida', nameHi: 'नोएडा' },
      { name: 'Kanpur Nagar', nameHi: 'कानपुर' },
      { name: 'Lucknow', nameHi: 'लखनऊ' },
      { name: 'Meerut', nameHi: 'मेरठ' },
      { name: 'Prayagraj / Allahabad', nameHi: 'प्रयागराज' },
      { name: 'Varanasi', nameHi: 'वाराणसी' }
    ]
  },
  {
    name: 'West Bengal',
    nameHi: 'पश्चिम बंगाल',
    districts: [
      { name: 'Bankura', nameHi: 'बांकुड़ा' },
      { name: 'Bardhaman', nameHi: 'बर्दवान' },
      { name: 'Darjeeling', nameHi: 'दार्जिलिंग' },
      { name: 'Hooghly', nameHi: 'हुगली' },
      { name: 'Howrah', nameHi: 'हावड़ा' },
      { name: 'Kolkata', nameHi: 'कोलकाता' },
      { name: 'Murshidabad', nameHi: 'मुर्शिदाबाद' },
      { name: 'North 24 Parganas', nameHi: 'उत्तर 24 परगना' },
      { name: 'Paschim Medinipur', nameHi: 'पश्चिम मेदिनीपुर' },
      { name: 'South 24 Parganas', nameHi: 'दक्षिण 24 परगना' },
      { name: 'Siliguri / Jalpaiguri', nameHi: 'सिलीगुड़ी' }
    ]
  },
  {
    name: 'Other States / UTs',
    nameHi: 'अन्य राज्य / केंद्र शासित प्रदेश',
    districts: [
      { name: 'Chhattisgarh', nameHi: 'छत्तीसगढ़' },
      { name: 'Goa', nameHi: 'गोवा' },
      { name: 'Himachal Pradesh', nameHi: 'हिमाचल प्रदेश' },
      { name: 'Jammu & Kashmir', nameHi: 'जम्मू और कश्मीर' },
      { name: 'Jharkhand', nameHi: 'झारखंड' },
      { name: 'Ladakh', nameHi: 'लद्दाख' },
      { name: 'Puducherry', nameHi: 'पुडुचेरी' },
      { name: 'Tripura', nameHi: 'त्रिपुरा' },
      { name: 'Uttarakhand', nameHi: 'उत्तराखंड' }
    ]
  }
];
