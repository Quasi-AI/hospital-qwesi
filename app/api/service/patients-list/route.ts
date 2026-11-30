import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Patient from '@/models/Patient';

// GET /api/service/patients-list
//
// Server-to-server endpoint for the Qwesi customer-service call list,
// authenticated with `x-api-key: <HOSPITAL_DASHBOARD_API_KEY>` (same shared
// secret as /api/service/patient-lookup).
//
// Deliberately minimal: only the fields a caller needs to ring a newly signed-up
// patient (id, name, phone, sign-up date). No medical, billing or contact-email
// data leaves this endpoint.
export async function GET(request: NextRequest) {
  try {
    const providedKey = request.headers.get('x-api-key');
    const expectedKey = process.env.HOSPITAL_DASHBOARD_API_KEY;

    if (!expectedKey) {
      console.error('HOSPITAL_DASHBOARD_API_KEY is not configured on the server.');
      return NextResponse.json({ success: false, error: 'Service not configured' }, { status: 500 });
    }
    if (!providedKey || providedKey !== expectedKey) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();

    const patients = await Patient.find({ phone: { $exists: true, $ne: '' } })
      .select('patientId name phone createdAt')
      .lean();

    return NextResponse.json({
      success: true,
      patients: patients.map((p: any) => ({
        patientId: p.patientId || String(p._id),
        name: p.name || '',
        phone: p.phone || '',
        createdAt: p.createdAt || null,
      })),
    });
  } catch (error) {
    console.error('Error in patients-list service endpoint:', error);
    return NextResponse.json({ success: false, error: 'Lookup failed' }, { status: 500 });
  }
}
