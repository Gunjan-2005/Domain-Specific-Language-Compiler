import pandas as pd
import matplotlib.pyplot as plt
import pandas as pd
import matplotlib.pyplot as plt
df = pd.read_csv('movies_data.csv')
print(df['imdb_rating'].mean())
print(df['budget'].mean())
print(df['revenue'].mean())
print(df['imdb_rating'].median())
print(df['budget'].median())
print(df['revenue'].median())
df['imdb_rating'].hist()
import matplotlib.pyplot as plt
plt.show()
df.plot.scatter(x='industry', y='industry')
plt.show()
df.to_csv('movies_output.py', index=False)
