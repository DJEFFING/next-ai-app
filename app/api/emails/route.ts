// import { EmailRequest } from './../../models/emailRequest';
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import OpenAI from "openai";
import { EmailGenerate } from "@/app/models/emailRequest";

export async function POST(request: NextRequest) {

    try {
        const body = await request.json();
        const userId = "617b79c8-f69f-45fa-8dff-766387ff64e9";

        // Verifier si l'utilisateur existe en base de donnée
        const user = await prisma.user.findUnique({ where: { id: userId } });
        if (!user) {
            return NextResponse.json(
                { error: "l'utilisateur n'existe pas." },
                { status: 400 }
            );
        }
        
        // Creation du models
        const emailGenerate: EmailGenerate = {
            name: body.name,
            destination: body.destination,
            object: body.object,
            contexte: body.contexte,
            objectif: body.objectif,
            language: body.language,
            size: body.size,
            ton: body.ton,
            style: body.style,
            humor: body.humor,
            emoji: body.emoji,
            userId: user.id,
            content: ""
        }


        // Validation
        if (!emailGenerate.name || !emailGenerate.destination || !emailGenerate.object) {
            return NextResponse.json(
                { error: "Champs requis manquants" },
                { status: 400 }
            );
        }



        // Generation de l'email - AJOUT DE AWAIT ICI
        const response = await emailGenerator(emailGenerate);


        //Enregistrement de l'email dans la base de données
        emailGenerate.content = response ?? '';
        const newEmail = await prisma.emailGenerate.create({
            data: emailGenerate
        });

        return NextResponse.json({
            success: true,
            content: newEmail.content // Retour de l'email générer
        }, { status: 200 });

    } catch (error) {
        console.error("Erreur lors de la génération:", error);
        return NextResponse.json(
            { error: "Erreur serveur" },
            { status: 500 }
        );
    }
}


const emailGenerator = async (emailGenerate: EmailGenerate) => {
    const client = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY, // Assurez-vous d'avoir la clé API
    });

    // System prompt
    const systemPrompt = `Tu es un expert en communication écrite et en rédaction professionnelle.
      Ta mission est de rédiger un e-mail clair, structuré et percutant, basé sur les informations fournies par l'utilisateur.
      - Rédige un e-mail complet dans la langue indiquée
      - Le style doit correspondre exactement au ton demandé
      - L'e-mail doit contenir (Une accroche ou introduction claire, Le contexte résumé en 2-3 phrases, Les arguments principaux présentés de façon logique, Une conclusion incitant le destinataire à agir)
      - Utiliser une formulation professionnelle, fluide et naturelle, sans fautes.
      - Ne pas inventer d'informations non fournies
      - Formater avec des paragraphes aérés pour une lecture facile`;

    // User prompt
    const userPrompt = `Paramètres fournis :
        1. Objet du mail : ${emailGenerate.object}
        2. Destinataire: ${emailGenerate.destination}
        3. Langue : ${emailGenerate.language}
        4. Context : ${emailGenerate.contexte}
        5. Ce que je veux obtenir : ${emailGenerate.objectif}
        6. Ton du mail : ${emailGenerate.ton}
        7. Humeur : ${emailGenerate.humor}
        8. Style d'email: ${emailGenerate.style}
        9. Taille: ${emailGenerate.size}
        10. Ajouter des emojis: ${emailGenerate.emoji}
        11. Signature (nom) : ${emailGenerate.name}`;

    // Appel à l'API OpenAI
    const completion = await client.chat.completions.create({
        model: "gpt-4o", // Utilisez "gpt-4o" ou "gpt-3.5-turbo" si vous n'avez pas accès à gpt-4
        messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt }
        ],
        temperature: 0.7,
        max_tokens: 1500
    });
    return completion.choices[0].message.content;
}

