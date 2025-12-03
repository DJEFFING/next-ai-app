import { User } from "@/app/models/user";
import prisma from "@/lib/prisma";
import { NextResponse } from 'next/server';
import {v4 as uuidv4} from 'uuid'

export async function POST(request: Request) {
    try{
        const body = await request.json();

        const user: User = {
            id: uuidv4(),
            username: body.username,
            email: body.email,
            password: body.password,
            clerk_id: 234,
            img_profile: body.img_profile,
            isVerified: false
        }

        // Validation
        if (!user.username || !user.email || !user.password) {
            return NextResponse.json(
                { error: "Champs requis manquants" },
                { status: 400 }
            );
        }

        //Enregister l'utilisateur dans la base de données
        const newUser = await prisma.user.create({
            data: user
        });

        return NextResponse.json({
            success: true,
            content: newUser
        }, { status: 200 });

    }catch(error){
        console.error("Erreur lors de la génération:", error);
        return NextResponse.json(
            { error: "Erreur serveur" },
            { status: 500 }
        );
    }
}