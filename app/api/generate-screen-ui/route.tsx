import { db } from "@/config/db";
import { openrouter } from "@/config/openroute";
import { ScreenConfigTable } from "@/config/schema";
import { GENERATE_SCREEN_PROMPT } from "@/data/Prompt";
import { error } from "console";
import { and, eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest) {
    const {projectId,screenId,screenName,purpose,screenDescription,projectVisualDescription} = await req.json();
    
    const userInput=`
    screen name: ${screenName},
    screen purpose: ${purpose},
    screen description: ${screenDescription} `
    //project visual description: ${projectVisualDescription}
    
    try {
    const aiResult = await openrouter.chat.send({
          chatRequest: {
            model: "anthropic/claude-sonnet-4.6",
            messages: [
                {
                    role:'system',
                    content:[
                        {
                            type:'text',
                            text: GENERATE_SCREEN_PROMPT
                        }
                    ]
                },
              {
                role: "user",
                content: [
                    {
                        type: "text",
                        text: userInput
                    },
                ]
              }
            ],
            stream: false 
          }
        });
        const code = aiResult?.choices[0]?.message?.content;
        const updateResult=await db.update(ScreenConfigTable)
        .set({
            code:code as string
        }).where(and(eq(ScreenConfigTable.projectId,projectId),
        eq(ScreenConfigTable.screenId,screenId as string)))
        .returning()

        return NextResponse.json(updateResult[0])
    } 
    catch (error){
        return NextResponse.json({msg:"Internal Server Error"})
    } 
}