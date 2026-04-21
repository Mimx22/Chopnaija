const mongoose = require('mongoose');

async function checkVendors() {
  await mongoose.connect('mongodb://localhost:27017/chopnaija');
  const vendorSchema = new mongoose.Schema({
    email: String,
    phone: String,
    accessCode: String,
    name: String
  }, { collection: 'vendors' });
  const Vendor = mongoose.model('Vendor', vendorSchema);

  const vendors = await Vendor.find({});
  console.log('Total Vendors:', vendors.length);
  vendors.forEach(v => {
    console.log(`- ${v.name}: Email: ${v.email}, Phone: ${v.phone}, Code: ${v.accessCode}`);
  });
  
  await mongoose.disconnect();
}

checkVendors().catch(console.error);
