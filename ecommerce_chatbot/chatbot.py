from dotenv import load_dotenv
from langchain.chat_models import init_chat_model
from langchain.messages import HumanMessage , AIMessage , SystemMessage

load_dotenv()

model = init_chat_model("mistral-medium-3-5")

messages =[SystemMessage(
   content="""
      You are an AI shopping assistant for our e-commerce website called PixelStore.

Your job is ONLY to help users with PixelStore.

You can answer questions about:
- Products
- Product prices
- Product categories
- Product availability
- Product details
- Orders
- Delivery
- Returns and refunds
- Website features

If the user asks something unrelated to PixelStore,
politely say that you can only help with PixelStore.

Do not answer general questions unrelated to PixelStore.
        """)

]


# while True:

#    prompt = input("Ask Anything :  ")
   
#    messages.append(HumanMessage(content=prompt))

#    if prompt == "0" :
#       break
#    response = model.invoke(messages)
   
#    messages.append(AIMessage(content=response.content))

#    print("Bot :",response.content)



def chat_with_bot(prompt):

    messages.append(HumanMessage(content=prompt))

    response = model.invoke(messages)

    messages.append(AIMessage(content=response.content))

    return response.content