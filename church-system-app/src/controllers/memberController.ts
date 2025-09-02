import { Request, Response } from 'express';
import Member from '../models/member';
import { calculateAge } from '../utils/ageCalculator';

class MemberController {
    // Method to add a new member
    async addMember(req: Request, res: Response) {
        try {
            const { fullName, dateOfBirth, location, churchGroup } = req.body;
            const age = calculateAge(dateOfBirth);
            const member = new Member({
                fullName,
                dateOfBirth,
                age,
                location,
                churchGroup,
                picture: req.file?.path // Assuming picture upload is handled by middleware
            });
            await member.save();
            res.status(201).json({ message: 'Member added successfully', member });
        } catch (error) {
            res.status(500).json({ message: 'Error adding member', error });
        }
    }

    // Method to view all members
    async viewMembers(req: Request, res: Response) {
        try {
            const members = await Member.find();
            res.status(200).json(members);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving members', error });
        }
    }
}

export default new MemberController();