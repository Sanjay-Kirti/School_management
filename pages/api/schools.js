import { getAllSchools, addSchool } from '../../lib/db';
import { validateSchoolData } from '../../utils/validation';

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      const result = await getAllSchools();
      
      if (result.success) {
        res.status(200).json({
          success: true,
          data: result.data,
          message: 'Schools fetched successfully'
        });
      } else {
        res.status(500).json({
          success: false,
          message: 'Failed to fetch schools',
          error: result.error
        });
      }
    } 
    else if (req.method === 'POST') {
      const schoolData = req.body;
      
      const validation = validateSchoolData(schoolData);
      if (!validation.isValid) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: validation.errors
        });
      }
      
      const result = await addSchool(schoolData);
      
      if (result.success) {
        res.status(201).json({
          success: true,
          data: { id: result.data.insertId, ...schoolData },
          message: 'School added successfully'
        });
      } else {
        res.status(500).json({
          success: false,
          message: 'Failed to add school',
          error: result.error
        });
      }
    } 
    else {
      res.setHeader('Allow', ['GET', 'POST']);
      res.status(405).json({
        success: false,
        message: `Method ${req.method} not allowed`
      });
    }
  } catch (error) {
    console.error('API Error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
}
