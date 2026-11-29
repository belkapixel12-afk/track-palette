const tracks = [
  {
    name: "Jesus v2",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRqgAAABXRUJQVlA4IJwAAAAQBgCdASoyADIAPqlSok0mJKMiKBQIAMAVCWUAz9oQfleq3MAAHZwwGtM9eiRzWd2TjymdRddfO1gA/vSbXIlHHNIFb5cK3qi1T/Lf+W+VfLT+BSdQnmTYz3Qs7CXv+ndcyd/07OsAARfH2YGlYxZy/4VsiYIfK1wDzaZBGibDBPwzrLq9VX6dvmAeJ1jc9kiqJvomYkC43rEy3AA=",
  },
  {
    name: "Москва слезам не верит",
    album: "SC WARS MIX",
    cover:
      "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/a9/d5/75/a9d5750c-205c-05ae-3624-26d5eed75b4d/cover.jpg/600x600bb.jpg",
    single: false,
    fallback:
      "data:image/webp;base64,UklGRtgDAABXRUJQVlA4IMwDAADwEgCdASoyADIAPp04l0kloyIhMfxu2LATiWwAtRshSxyRbI/nNwUNnXb9ZP+i3XnmU/Xj1ctN83oT/K0DTIjMVYK6ZJnUSZnG3PPlxaY1A/u8nv3nDUcThoAkIDf8vOR5/ENuc83ObTSOWG8v84xHl0Vq731LoKF64qtWvEwjJkbBoVwBriLCjN7QZMAtBqqoXc94dLB18d15FR37YzKgAP7qTb5rrLDv5AVb0UZuDrYGuzUUIZKv3mwWCqA//1C3iUq1D8FUXMt5Z8BQWKfN4e86FTyQN7YaNBrf5giSAsK4JL+HW1bTtba8W46C2qF6KtXQeALJ17TJsfdFMaA/Tbb3mTOb6Pfkbq1tloVujpO4AL5hXYebuhiYWLmWj9oOPQMgpjeFKVTZEPSGz2AlfYcB/YJTRTK/0jT45NOzBSehFgI9CkupdwwblMng26ZQ0Vfj3ZlxXTtPOmUOqYFuaV947Vp8S7yIgm9c1VFKiifZuUQs2skvoywblIp7SRQ+Kp2YWNMi8CwCkE377UNJiP3ROM+KSvzr8HAJ3624xbXSovy+W9EPJSQmHNXBY2RUDjnDP3xnIWmA67gr0AUWT6nwaZ7SOIgYJK+l3lYwNhZ4hK+zDnj0wH1t2poFbVjD+LRuCgCUzBVEHlC+GUIu0r6IoD2R/WQK5PDxCVotev4pnxBwabuInjMfqld1dxjzezd+UDDuodALnL9+PWdANXH5P5dY3+Z/jrs11CUpIrMTv9v01w3LJQKKuFKM4J7NM51LexeUntd1URaLZJ/CCewraesBPKdPwBLh8VWsLKHdNwuD0VlI2AIK0ZEgrRBqkoVBZratJCZuPplYNb2/jQFt+csW07vKNuArnRoY4NrD9gHoap2sbuR8NqH1ZEDHn0yzt7/e2cO7izw2FD8MoDgX+O+HhAnVD82kwIOvoYoDAYWgm3U4PuXSxZLsCyeLhStFzBtrxsL0UK/Jc+qZOCg+q9eqVKV1kAQUf9C5WPlNtnxmcBEZP1kboA3hZGE2rdPtXhA00ByGmVyDkEIRQpW2L6eozPPmfwnHOy61D3buslXlqY3i7H5KWUtbLWoASKJW6MCQeNOQKUV+WWALhmZV5N+lgD0UApzLE5lAivuI1BCZN1YedG9mubykGdvRSwfMCxQXxQERNZC5i7O7l2XN7YkHh+YzY5Xrv/lik1I+i703JjhpV+bLhQBA7+gc7wlFysjDlsp7zjIrGmICfUImLBqN/CEqA0KE/PeNM7mO4uyoQGBBYcrEoOWPRuE/X5882gABWIRzAAA=",
  },
  {
    name: "bye, bay<3",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRuwBAABXRUJQVlA4IOABAACQCgCdASoyADIAPqlEnUkmI6KhMBgLAMAVCWYNuEV1GgQ633LATYuxaB6AHTAERFu5vQAK/8BXrY7FzpsR6/2qaQQ4B+jr4VuQrXDcAFn/dc4FBKNsXB2nU8hpjgAA/qzfe1+LyvmtYrnx6adszIatPnANP4ZEc/+Tb0GPnf/8TZs7vYvnf/mRxKqhZdJLg6TpcxTJXs7Sm18vwLX/5OQxzj/+Tj3Q2HKhotsJ4V/nRAlECY56+okXLHdkHe4e95uwyzjEpat6ev/xYbTpw85qKch0XAQXvA1V6YA6X973a6pO9vXBokmtFkcLYYXjuwgH6Wc/R9iHSxxRyzkOJfxP/3MPDxWfVdZ/AouSw8CzrXoRuCIQbvrMu35kgq6FzXggpTUi92IoF9K1wUjJdf4P1SuOoifO0dgB9ut7hsi+gfQ6pSnfzJGCy2K+hWVgWjZiB6aN+L7lYl0z4rpTaWG2BBOzh6r8WzuSeqm6q/MTWklPgUffX5iVc9z1TgLXE41wDnb1yRKV7qYyr8e1l0o7rUmpO3j9cRNXXQB1NLPUlozCjsLGwvfVJSYfHMWJ6bVZE1WrRqV9PBcjGC9xP7cCuk3O5qsAmTkwW+cSHQf7kNaUr7kdKyCyOwoPi7G+AAA=",
  },
  {
    name: "z1",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRvIBAABXRUJQVlA4IOYBAADwCwCdASoyADIAPqlQoU4mJCKiIgogwBUJaQARU9OCtGZAF81tX0yjxxfPfsD7q6lkJvHb9M8rUNNlvmGLoZ/2rHsw4tMQW74Kr983j0mYESafd81gbh2w4ZW8EFY9nVUUaKffPq8AAAD+7m/Tuwik/Powmxd7lkoB18eNyQRuvqQd7eeJd5p6RlqpSEM9N3zLC6cv6520J8LpRW0Ww83bEAokjeMya/II+rxTkZZP+Mh9Ahzy7UztAB/AYNIGcr48pimJ+N0Rylf58iVLd85pBUS2/O4wzvx0MvDL8+kVQizwcDBXy7ZSkD4GpP3r9XaP65Veq4j2CMUmpb1RGUa9ls6VrGOfllrT986u4ApLgQoAUaqYM14pdwb3AdHRAnQcCtsK7GkC00AzsTVsNN11LDh8XELVKOr6CzdL5dHWaa3bvSsiOFrbgdzmKF1snkvrpfdWDC1cIHoJgDyXfRM/9kZ2LyFrpmGjXDIk4DRoZa3rYq+9xEBTejrUexAHUUChzgt9bijvAx7aZgjpHm8pUf9WjG/Swq4olL/53vT7twD7+sjAH469YAJqbTjmYnG0zD64JTnkKcBl7AulT8UnN5tQwV1dw63WIxCRiX1oNtMn5n+acZR6p22U3gNI0LdjMTkAAAA=",
  },
  {
    name: "Hello, World!",
    album: "ZMod pt. 1",
    cover: null,
    single: false,
    fallback:
      "data:image/webp;base64,UklGRu4BAABXRUJQVlA4IOIBAABQDQCdASoyADIAPqlMn0umJCKhog3YwBUJajuDiABBli7/busEoB3H5AOk4N94pdAB5gP2A9Zn+AdQB/a+oA59T2b8iKV6VPLuvVwjMX905bjfzbNMlCHqnqV8Ggi5XIc5wVeeDM4rMJkQnN0RMwm1QfBsAP71JK01ZHT4sYDqoL2907a+XuCMvpWuv9lGYutJ5/FPnnO2WodY5TNTPu8zDEfx7R9MjrXpj0ZnLpPM4q2qF5DN3ndx6D/yMbhinxZBtIIZ1CGcD+WCY0SIkhcGeYSLNEJOZAtfzrX8bj8XETxjDkefQnBPxFkiYti2dlRdOEZIGdspLrQFNXI0StN16hHaeOQmPwH0C5CdSi+OnPp37jEMuJ/LWipoyYwMXzCVVcVvtNdKKLMV7V4MUaSvwWIv0qiNKuLtSxbVdgx/iATp0UdQtvG2XffxGt+UdwgJ9AUj8HSpMm0SZfS6bxdn70pOBEXu5c21WTIzQC3gUf6TdEPZV4xFL9WAnp2JlBO8yb4Za/D3iglRxE2bmrgpsMhcbENmgbh5aYY8zAR2Ky/MWzSqnJhoSveUYl4L1NUfNUYMfkwplrkpw8TmJghKIg4jzMB4wy/k/dFKljWk+RKHQuGZfsAXw4kCyzY5bwgAAA==",
  },
  {
    name: "addon (u need me)",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRvYBAABXRUJQVlA4IOoBAABwDACdASoyADIAPqlMn0wmJCKiIg3YwBUJagC8ocDZ3fL+O+QCnX+MDmJekB5gPOZ6GbqIufV9mmsmoIDWVsXz6J5wpUdValo98FB8VAVONiwTwZwjP5wHmUROc9rI1bHj39W7qmW5BLMi1AAA/ub6tH6DAr/F//PTy2qHXmwZh9U6ow/53JNaBKz+z/9DqQVf85X/fDRR9KP9a4Odf/hKcwlrt71dpdPMBFz3g4KaNxPTV4D/SCuE/biXCi9k6Q8lzRlO2ZM7mUM/rMDWByNocI+k92SdFbg6rKatV5qQE/HgX5XAYo+LBFa4bdLNiq8wMMppraJutBdwqcfeQ3i1xmzybzbkVIIzUXOaPc73w6t7Om/SN+d+W7nie44eEyPZVAHPr4qj0G5k9TDgdz9VknTVXgmfYicdD91xGAD4DF9bJzj+v/RxHAdICtyhPyIOIYo2hs88aI32/zzNBCmF4ka6OfPmNBrslzCd22lv2Q6hjEpjqZfAr4dgFJhwvs9rpVQKEAU0+O9CpImITIxtbmuAPa4YaZ25/0Me/jb9tg9LVRVAn1j9KmLm3/qQYlJYvdlFybiiZU2rkLaBG2ODDpRROgp3i8ZoNjF1Z76cX5G2XKUUKNbtzuT6zR74Tetb4+qGhDF8UAAA",
  },
  {
    name: "creepy groupes",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRsQAAABXRUJQVlA4ILgAAAAQBgCdASoyADIAPqlMoEsmJCMhrBqoAMAVCWUAzpyAd0gHPlMYElKaTsrjNgs8anR5Fz+DEpFPXhAA95/Vv3W6lP0LUh/dLCG6db/dhRp8nfnYa7PegWV+SL4cxEcN22K1ZYViA/pDQG4XM0NSJrtgIArlQNB1RqCnVQSCC83jXHTCNKyZvTbx2SrEjK+XJGwrwi+IOHmICi/tbWxWEQRl2Cm1ar9Jigj1CvgJkflmZDnF/4ZAAAAA",
  },
  {
    name: "элитры",
    album: "HBD22",
    cover:
      "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c9/b5/d7/c9b5d7f6-e567-ddb9-0ce3-ad620c13eaf3/cover.jpg/600x600bb.jpg",
    single: true,
    fallback:
      "data:image/webp;base64,UklGRk4BAABXRUJQVlA4IEIBAAAwCACdASoyADIAPqlUo00mJKMiJhVYoMAVCWkACqK3iDFav7TyifQ4uQnYYbZyEf2Kl0kAGJCOKNeu2NnzoajkeA6E1NGnSRYmAAD++TeMxqEcISR/1xezR7//7DPs1u7fnPde9elqvW/CzC/Wyurwqcoi8fXGOtvbqqPrrV71lLQ81Sm979X8FCcUIef7HwWB7PbtcSX7dRdPee+mZ9uP+VzeKY4/2McGu3OsaUPXNZvXWSnBtB/HUDn/+lR/3SO9SchU39ex0ZQb58vEs/udfmBY/Nyt1VzHBVs6mo1myjn9ks4kCKovCc4vlPwrWbmwXasAfcxgT0yLnM2ElZ6f2bIc5j9yKHfXoEEkvMjqEhdJXCRGqKv7pVKY0evsGnqyqTNapd5dNPNgoDPOauaK0ocsS2vF5gGkcj3AzgeKAAAA",
  },
  {
    name: "Набор положительных качеств",
    album: "SC WARS MIX",
    cover:
      "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/a9/d5/75/a9d5750c-205c-05ae-3624-26d5eed75b4d/cover.jpg/600x600bb.jpg",
    single: false,
    fallback:
      "data:image/webp;base64,UklGRnIDAABXRUJQVlA4IGYDAACQEACdASoyADIAPqE8mkkmIyKhMfxraMAUCWwAtGevxFGKueZILqltv1a7bzzAfrx6xWmwb0dPr+ZESJr1SgLWg2JWU3PmWVFXF7o8eS40xYCsJLD9giRAIu2hAF4Q503iBbEP98YDtmoyDS2UcT2pz+L4xjZ5F2Kp15o7kVdg5hri/9lyCkOnWAU1zAAA/upNvm84uZ62bv+GGwzcV9Zobh/Da2r59aiPe1xgh+DoQ/Aphr1NTT2+bop/XVLSaWPD3mudDm0u/8jNN6GeVwixyjKMNAXCsj/pT+mQJC4ynD2tZ5jE6PISGNw5E/mGH3PWepP7TYrbg9LwTlYiafnojBTqopA9ndzQAQkmUs/x4GKKH+OIiWFRXZmNK0l/yFnCXK2awjafk5wY9U5kzGk5BmWNruMIpzJZBHK2Z4jaxwuouDc/u7v31W3VEj6DAKzDV3iOB7oun2fvfIqkL4IIgiXoXw4m6Ow/w8uAeJxa4PKBJABGnLEn0+lz1YCXosvg828o+2aYTKZYa9MfojzNajPDN4K/L9/RFrZ++Snqt9KznfHhrpCc27ebua2Xtmn9uX7265AxMDAQ92FdTyaCsdursap9nclv6eUG9eoewP4hP9IRiI1zkg/JJX4Ory1QBL3H6nIu2NJNrUmmA0cqd8TNGSgxHd+U1vyNlJp9+PUftjK98n65Fzn3P8gJafcGH2LMSkQMNuK+rfzj94Lqh0TM1Wcicjz3/ZmvrsJGFn1m0iHtEzwqQBUZ1WZjGVx0A9NrDYcOx6cpa+6SShXosL4A2bBMoGNOid+RZ4sQ5gTVZB1CBU/ZuiRB9ACNsGxz+BS4zm8NhKrnowVzSKwVCRihIXfEnYS8VB0xkeD/78N47Emb17PwdS+M0vw/V5f9nnKKm57sdEqcVvDt2nCluTj62HOGcMiMAbiAECiwGSH84sdZgNkw+msfzxVxjTIXb8q2fGZU4iOpheL3es+do/mAnJgCrCY6opZVENu8s7nWG9oSQkoBYyZy7AsdR7rwV2LOGJVqeFgfzhGEHyqdLGI1+ybqXhSZ9Bms97MpviTSxe+mJQ1Ast/fwoyrCp6EWrDVRtJ4HNP6VcEImUnpa9PWBsn/BU2yJvv6CrVfMaXY0hVT62RGV1ekwsGME7dCdrkAAAA=",
  },
  {
    name: "20kg",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRgACAABXRUJQVlA4IPQBAAAQDACdASoyADIAPqlInEumJCKhrBK8yMAVCWMAvNfpOqDT6tLm55lL3ypRzFsziRRAfIpo4QTpxpQkmqCQb861MmAYwplonj8UN713sOoEpC7Pkqr35/VqqJTswL2ENn1pZZ5mlMS1EqAA/v3b1dvtm+EeZ3fQYKLTzyJoRXZMPZYTOvCdwM39d1ebSLWnaRUuYKJR/WccrWnM9Hvs2lxkT1qYlzMcNmFXTsPHyS9hWzvf88ZtT4r3Oq0vXA2cGGMsGFMDgJawDUuDsD/evWmi+2SoUjVPMDvg21DU2GSTth9+xLdN8uJvjOuqiy8owv5qYl/c7Varv9wOZYbN0fUotAeu63MQY0s3GuovxqRvxJayH/QvuNZ74vZfKeohrFiue1AseNp0VK9ZCdwfROBe1zpn8WgfMc8m/OvYDN88pXS4JeG75BEcnOb1t/Kp0ZR7b2aZIl7iCjqeKCtEqdcgh+mXxLxnQAbrRCfoIOZrlWl48QDgEIThErDVkWmAU/FDAXJNB6BFXfPNEV8auFlKtIROf6pjo7phXyg0W1iAHrbsyQ+R7X0nnh44E7bu3ur7dfRUn/g/2zkt+TzwIT4xe9YfRKyyU3K06rqVWnbRfUZy/GAJhjC3vj0fMiKj3AFn6AcY0i3+AkS8SlhI9ZYk+YwAAA==",
  },
  {
    name: "1bp2",
    album: "1bp2",
    cover:
      "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/03/e3/d6/03e3d6b5-4d2c-4459-d4ed-44ebf251aa32/cover.jpg/600x600bb.jpg",
    single: true,
    fallback:
      "data:image/webp;base64,UklGRqwBAABXRUJQVlA4IKABAACQCgCdASoyADIAPqlOokymJCMiKBQJWMAVCWIA0xxpDeLYdjl+oHBq5LsA7YTDL69ONncWfnf5n3Gkb+nDSv1G5E/LuLy1ITDz0jP4rmRHmseBsg5L9g2l7lvFqOAA/QNlV1xnUrcSPNDHHB+ihXeO3gg0qAM+lLFqeYfttktQUM+T5pdbIPzdLVf+aIrQjer+5OSxh7DToq5Fs/OUY4acOQz/EyEIaFOadD+sTIzZ8UcLL9t/sgq7TF68Rg0N5l8srXIVHnSYYTq8mhwxl044A0Z4znRbqs1TIVnEovSJWYjOYi3br0A57hLypcKdplApE6XPeN9LkVWWQ+1rJgZdNxkM3TrLI+P22Qh3LsBAOVoqjGwyuQXYvu7enTSjDdD9Wa+7uFZPe56z3PXn07b4gmMhDkU5z+oCOjBZzmRRBHWYXUqUvStvnX5CreVuHB7KXB3CeJt/fGbkLkR4qC5p9sXhrkdVAnvdpAgXDvQfqoFmR9pA1nBesBJHZpSik274hrXR97Wf1f7xDXNY2pUwQoMRZo7YM2y5S8AQ7AAAAA==",
  },
  {
    name: "mansion",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRiACAABXRUJQVlA4IBQCAADwCwCdASoyADIAPqlMoEwmJCMiKhM6MMAVCWIA0AwU0V5PrB2C5b1v1HO9AeUcTQ4ihPHVuFdWr/EZkzWlLH7/FQd5PSzXlOXv78b153PfH/Vu5HQqQeIO1WUlJDIhn5qkdmlHlZvvAAD9A2WKvqdHmVA6ya5X/ggThNRRXUS8ud5M0ErRV/wpWe2QDLeISQAPGnD/5oCYQTTO75LWCbCthSVTAP79opNXGcz/jk/+c4uTN+S53WJVQsFLuhgdthVWdIH4fBKPw/EOIs0U8xmkxvWs5F0vUT3fTP9efubhqnLQ2U7SbZEU/ErRxHuNninJt1nUIzChjRbqepP5QV+R2zKxzzWzMA/nd29tDtVO9O338R/PJDgWBkctB/rG4n6l/EoFI7EhzNwCm2B1L3kDiZMYHX+o0o4qSg3Q0wtftifADqpesJylstPANmLOUzGePUX0RHAzHFny0mBHjL8D3j49s4HScobJS9T75Duk6yDdny+rUaD7mtkdHIZZeUdymo0+MwlxZRY+wtSX0cB6Rv3Q1aL1igYrK8vvOK7pvrhqRy99+cjwrGzJPWARXZOQllfUHQTiVlaUSO4bTdGPNnbxbOwltTJuUETKWhwFQLzNRn0WOMpPAp9PCqLuGV5buZBnrKnxYGL+m4CGOA4b+9gJ0tunqx/La6S8mRtKbHdesYazCPnJ3qmKohwBDrbAAAAA",
  },
  {
    name: "VoidHeretik",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRiACAABXRUJQVlA4IBQCAADwCwCdASoyADIAPqlMoEwmJCMiKhM6MMAVCWIA0AwU0V5PrB2C5b1v1HO9AeUcTQ4ihPHVuFdWr/EZkzWlLH7/FQd5PSzXlOXv78b153PfH/Vu5HQqQeIO1WUlJDIhn5qkdmlHlZvvAAD9A2WKvqdHmVA6ya5X/ggThNRRXUS8ud5M0ErRV/wpWe2QDLeISQAPGnD/5oCYQTTO75LWCbCthSVTAP79opNXGcz/jk/+c4uTN+S53WJVQsFLuhgdthVWdIH4fBKPw/EOIs0U8xmkxvWs5F0vUT3fTP9efubhqnLQ2U7SbZEU/ErRxHuNninJt1nUIzChjRbqepP5QV+R2zKxzzWzMA/nd29tDtVO9O338R/PJDgWBkctB/rG4n6l/EoFI7EhzNwCm2B1L3kDiZMYHX+o0o4qSg3Q0wtftifADqpesJylstPANmLOUzGePUX0RHAzHFny0mBHjL8D3j49s4HScobJS9T75Duk6yDdny+rUaD7mtkdHIZZeUdymo0+MwlxZRY+wtSX0cB6Rv3Q1aL1igYrK8vvOK7pvrhqRy99+cjwrGzJPWARXZOQllfUHQTiVlaUSO4bTdGPNnbxbOwltTJuUETKWhwFQLzNRn0WOMpPAp9PCqLuGV5buZBnrKnxYGL+m4CGOA4b+9gJ0tunqx/La6S8mRtKbHdesYazCPnJ3qmKohwBDrbAAAAA",
  },
  {
    name: "z2",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRhwDAABXRUJQVlA4IBADAADQDgCdASoyADIAPqlEm0smIyIhrBgLMMAVCWgArz++COyO7h2D5IwpZGP6/ZQw3oc2r35UK3/ZKe/3S+BjfnMWl5TYDgR56EDTZiE3OR9XEnQGOWcXtfJZz6U2eSGcVpUsFGDogtFWY6TXOX0almz6sMNBu+kXWF656vGOaUaAAP64XnfpnTKny940bbgDKhD+s+GwY3eg6HJcaMYAxmG6dvIIYM24WSy0h+IcvrXMCb7MAN4Z7rz+D1cN9OxDzROQto8MDdejwvwM+mM/vL340VqY6OTC4ezXO2X6Tuesi5YeaHuVqwMDL3yYBYP1ANXyWAuJTLuY6soLR2Y3Ecn0EavJBGcrMkPMnby28N3n6v2rhSM5kNqliat4QXN7g2Ogk9Am37inke1p4NrRRJlXXT7NzLsh+7zq43zoZ1DMrXjVr+m3Q5cnHTapvfWJSNrhKMUnfe4ZvFELfnK8xpyXDeFa7HlWSfD6zCUmijfB61HcZcv4W8lcqOrXVC5oh3uHx6ExaKHwyiz/MicHc7v6mm9ZD/7RkQB7VzKaF4UdJ9EhPnGoBtyrDmRPEKm0VCuIIejI/noBk0DUZ6R6N7dLctN58vHkhQEPyXrq/Kx2Tv2Ax7gGU3KG93+ob6il9/t5wKTi6FIbzXDm3FJ92ZW2IPczxPF0fZPNARUgI6LCxGCetx/Y+nY0DPXKRTWmEsek/72ogxIqcRmHt1CjaYQFINDEd8vBUcoGIVfPLq1k+lXlVOPGuImMEoqLPW40bFEYatEXF+zfU0MUlFPZKmpMDhz5t4AeaLOCVSQZayh4viZEfZ22m76fqr0Sjjq9nNVMyhoP7cYHuVYpt2k6T33KP9EsTW9h+b8P0dZNTNaI5fuNJZJZi6HWKg9X+Py/7aGA0XP9IH5cQT4wobfQfA3f/GVfn9vc5qCu4aTqT4a0tcSl6hawKzAQXLf45ZnA9SfLk3/1nL9ptZJD7cA8AAy55Hv/MdV9GDWh6yXrKRNW+H2ET86/16ch3YRVKQRfP9NI9vyaFPx73miY6yXSIAAA",
  },
  {
    name: "poketlock",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRk4BAABXRUJQVlA4IEIBAAAwCACdASoyADIAPqlUo00mJKMiJhVYoMAVCWkACqK3iDFav7TyifQ4uQnYYbZyEf2Kl0kAGJCOKNeu2NnzoajkeA6E1NGnSRYmAAD++TeMxqEcISR/1xezR7//7DPs1u7fnPde9elqvW/CzC/Wyurwqcoi8fXGOtvbqqPrrV71lLQ81Sm979X8FCcUIef7HwWB7PbtcSX7dRdPee+mZ9uP+VzeKY4/2McGu3OsaUPXNZvXWSnBtB/HUDn/+lR/3SO9SchU39ex0ZQb58vEs/udfmBY/Nyt1VzHBVs6mo1myjn9ks4kCKovCc4vlPwrWbmwXasAfcxgT0yLnM2ElZ6f2bIc5j9yKHfXoEEkvMjqEhdJXCRGqKv7pVKY0evsGnqyqTNapd5dNPNgoDPOauaK0ocsS2vF5gGkcj3AzgeKAAAA",
  },
  {
    name: "z3",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRsoAAABXRUJQVlA4IL4AAAAwBgCdASoyADIAPqlSpE4mJKOiIgkQwBUJaWuVABjvVxSw5bM7GbJtnFXBkUgc2Trk/Ujt5RmmJSXYAP740OzUyTVeO40mGEO99o2BT/LpDutF+qYrwci0Q3zwRtzLoEHGuFbwy8mnUFPMYbCu/XBo1lntIiHu0H+Lv9M0cW3jC8CgNoqGqhcHfc5EZE/GPUZMAb1PRsBzG3BeidkH7abbGc/JZUKPbdzvy04C3N4D7JCjugNqmXg1FKQAAAAA",
  },
  {
    name: "История маленького Водопада",
    album: "История маленького Водопада",
    cover:
      "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/80/a7/e7/80a7e7b1-f209-e84b-54a4-714f2fb52e7f/cover.jpg/600x600bb.jpg",
    single: true,
    fallback:
      "data:image/webp;base64,UklGRiABAABXRUJQVlA4IBQBAACQCQCdASoyADIAPqlEnUmmI6KhLhSccMAVCWkA1BRRUJwRBEQP8fZok0tN2FE6mrpWOC903v/ImAEPpba9WlryXA75DVrmyhsYwafjD9rQIinQnCuAAP7or6e7FCSqyhDu0yHrAB9Fxm7DOiFjorGXPeePdaX7HsGV6oVwsbPZtmFwbTvdVE4wqqpa3LhAnZIO44n/LwD7KncmEnqHOZ6ShoLaYQuEuBuwh0kcCLc7QILMU1dUMdMVZKNC7z7icqpk4EsAQNzscYUCZfLhRJ1tXVkLR2qygNvHfCt6t4UShkyIjaUNE5vIpVK8sien0HNqj2Xm8gutUMpC7Mk4E4r6aInUlfWJc748oAz3B6wI/n3HjgA=",
  },
  {
    name: "бесконечное лето",
    album: "бесконечное лето",
    cover:
      "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/bb/3d/2b/bb3d2bcb-0bc6-6e1d-dcfb-3b4442365574/cover.jpg/600x600bb.jpg",
    single: true,
    fallback:
      "data:image/webp;base64,UklGRn4BAABXRUJQVlA4IHIBAACQCgCdASoyADIAPqFCm0kmJCKhMfcckMAUCWcAzNAy+j5GTVky0VS9MVgnKJpqUc4BFqXHiZI5NVvU592d/8GtWYQRMkltnT+Nc1G/BIUXod6FwzIo5ObR2O/w8mAA/u+pWFl8XLYltgkdItxfsLrgcBwE72B1gjz7/l4rZVMs2mFK0WkiuqFcIWBwByBjajU99FzEqe7UHTZXdObm374OP4mkcb6osb5PSTiXcvD6xYGvjzqkI3QRbGeXr3Fums53ipPR4rlg2riweN/ftPZEC+KkgUEhnRl+7wQl9MRdJthqdjYxPRWLfBEnNfDGHTPDG4WcDNc7Wo0rGhwwS1XvfO6CSoPp9o8gHFTItOMMADfR3zg7Mvhr5Cx1ILV91GCBPbgiVbL1od+nXL0nDNt7ogWkStMzStW8p6rca82qVB7PHY9TsrLREDkwa8AdDrljvYr5KGVzDZw9oYRdS1vdc0cRDe7OFh3JjeFuz+gAAAAA",
  },
  {
    name: "sorry;-(",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRiACAABXRUJQVlA4IBQCAADwCwCdASoyADIAPqlMoEwmJCMiKhM6MMAVCWIA0AwU0V5PrB2C5b1v1HO9AeUcTQ4ihPHVuFdWr/EZkzWlLH7/FQd5PSzXlOXv78b153PfH/Vu5HQqQeIO1WUlJDIhn5qkdmlHlZvvAAD9A2WKvqdHmVA6ya5X/ggThNRRXUS8ud5M0ErRV/wpWe2QDLeISQAPGnD/5oCYQTTO75LWCbCthSVTAP79opNXGcz/jk/+c4uTN+S53WJVQsFLuhgdthVWdIH4fBKPw/EOIs0U8xmkxvWs5F0vUT3fTP9efubhqnLQ2U7SbZEU/ErRxHuNninJt1nUIzChjRbqepP5QV+R2zKxzzWzMA/nd29tDtVO9O338R/PJDgWBkctB/rG4n6l/EoFI7EhzNwCm2B1L3kDiZMYHX+o0o4qSg3Q0wtftifADqpesJylstPANmLOUzGePUX0RHAzHFny0mBHjL8D3j49s4HScobJS9T75Duk6yDdny+rUaD7mtkdHIZZeUdymo0+MwlxZRY+wtSX0cB6Rv3Q1aL1igYrK8vvOK7pvrhqRy99+cjwrGzJPWARXZOQllfUHQTiVlaUSO4bTdGPNnbxbOwltTJuUETKWhwFQLzNRn0WOMpPAp9PCqLuGV5buZBnrKnxYGL+m4CGOA4b+9gJ0tunqx/La6S8mRtKbHdesYazCPnJ3qmKohwBDrbAAAAA",
  },
  {
    name: "shawtyX+",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRiACAABXRUJQVlA4IBQCAADwCwCdASoyADIAPqlMoEwmJCMiKhM6MMAVCWIA0AwU0V5PrB2C5b1v1HO9AeUcTQ4ihPHVuFdWr/EZkzWlLH7/FQd5PSzXlOXv78b153PfH/Vu5HQqQeIO1WUlJDIhn5qkdmlHlZvvAAD9A2WKvqdHmVA6ya5X/ggThNRRXUS8ud5M0ErRV/wpWe2QDLeISQAPGnD/5oCYQTTO75LWCbCthSVTAP79opNXGcz/jk/+c4uTN+S53WJVQsFLuhgdthVWdIH4fBKPw/EOIs0U8xmkxvWs5F0vUT3fTP9efubhqnLQ2U7SbZEU/ErRxHuNninJt1nUIzChjRbqepP5QV+R2zKxzzWzMA/nd29tDtVO9O338R/PJDgWBkctB/rG4n6l/EoFI7EhzNwCm2B1L3kDiZMYHX+o0o4qSg3Q0wtftifADqpesJylstPANmLOUzGePUX0RHAzHFny0mBHjL8D3j49s4HScobJS9T75Duk6yDdny+rUaD7mtkdHIZZeUdymo0+MwlxZRY+wtSX0cB6Rv3Q1aL1igYrK8vvOK7pvrhqRy99+cjwrGzJPWARXZOQllfUHQTiVlaUSO4bTdGPNnbxbOwltTJuUETKWhwFQLzNRn0WOMpPAp9PCqLuGV5buZBnrKnxYGL+m4CGOA4b+9gJ0tunqx/La6S8mRtKbHdesYazCPnJ3qmKohwBDrbAAAAA",
  },
  {
    name: "SCP-173",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRuQCAABXRUJQVlA4INgCAABQDQCdASoyADIAPqlEnEqmI6KhrBK/MMAVCWcAyAXIZvL8By427uUrwN0zeOH0ZtCdkB1sBFyiOJFJhOCoQ72Do66e3rMw8/eOO++i3aI8VYUhnPrHOr6RRaMGYV49tkKvQJ+ZcWu9PCsgfqaiHNnB55xAAP7duLnubxYNeS4IVISTpH83NHryPp/MrO6VgzHbtznVP3g4ojxA7gvDXt7z9qQvNt+X0c4+MSpYGYqk8PsyXyu2202sVnDwzaHtTwPQ8+MZ0gXc8/zmkSdILX4YjWX/q1Dvhr3mMlWgI7L5GCxOG+7g73s0izsoB+bVkpC7oaVYn4lOU6VlSt9x/J7TAVkZjIWNBZrWRZH/ddAxrGoAtfwaIUpZmnx5bEHbTDZ1bL1KsxITONeM/3q/Bg2lypcZ5V28l/hCybjPcpssU7ZLDf9aLIl9j2xMc1mriko8QKS2fTpRwV3XgVPaHQQB+dL0ztEmb2C+14i/LH1Ps9dNdAHBa7S1r5GRIp7XsVYHy/EogUuRbC4vJXLek/O8whddb0Mj0IJtbBvoyjPDpB6YsQ27trtc7FoLGnX8zJiOHqTKFdalWUiXk+oF/92Mvn/dLcfEKTJhf4aMDsOw7qUsrdT3FBDrPrRC/fg+OApKfDHcvFfYsychfx7h+f4gTENtjenw9zqMIMaA91ojlXnbxDh4hWxHiZSL/lwm9fHDZAZPxNYw78655IoeK3sBVC0GAzq9nmu/OMt5nQ/ZY6xwEbmnTS9o8+kQl9GwWTyplkeYwysiaRj6mC7X0zFDTPzpQlN6d5X2ZH+lOG5S0GwUym9+6jWrDPhqt3XFrc6X15UlhZ+DM9uL0c3E5X+zeOZzf5Ik1B96ZoGmM2XeJZLDNxyabgQbDENzVe/Y2HZuLldjRtxH/bbWg3FF1mWYqipj5kzsNLWeZ4XT/BvN78Bzy5GjfnzfVGsRrzupEjRLp6VcNk4AAA==",
  },
  {
    name: "Мой телефон",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRtQBAABXRUJQVlA4IMgBAADwCwCdASoyADIAPqlIn0umI6KhqhM7oMAVCWcAy2wK9yxOUBx0BmPQDpSgABMOxl2KFHTe4ZGlbeVF1tSrQ9DeHhZeKx7pePP23MOUv7xw3buwJb93D6smhkWlLAy6TR818yE8Z8cHgAD+/WPLuWqXZOWhguY5CV6CjRaJI17ywmJLCx73abWUIhTdFWHFg6jt8NNcjqDxyAed6vTuWpYBanxQ1LfN5K4TY8pOcr+X/HyKUAMFzMlIqqfqKoAYa0B8I3v6usExLIcmikMO1MjnrB9rJFb85eu8CfXpRrtlvaWJ9pxK0fUB9mhBKQtlelkJQeLpRZMPPEguX6mRWcKRJFBNQNcnT82zPN/rFMBVc7SebFLt02NX+D7o+egHAYeXO0A9NJnbMW354vIruZtw2XrEXb3oIvPNI5XEhMYIH3L6PvXFSWynQvjdOMuP4KjB85PB2XvtsYDAJcNFf8pO/2Hl+eF9t/Hyzcbl0iJza2acvNPeQ8VPyST17kSZJ1JYWlD3M2azP54vq57CmfeUL4ujZKNCmAR8M/1yZHDk2od2Smr+s2OJiAZIOgeVejToQPmo56ZxKTBsJBXrh/xjRLt1SSLxAAA=",
  },
  {
    name: "z4",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRsoAAABXRUJQVlA4IL4AAAAwBgCdASoyADIAPqlSpE4mJKOiIgkQwBUJaWuVABjvVxSw5bM7GbJtnFXBkUgc2Trk/Ujt5RmmJSXYAP740OzUyTVeO40mGEO99o2BT/LpDutF+qYrwci0Q3zwRtzLoEHGuFbwy8mnUFPMYbCu/XBo1lntIiHu0H+Lv9M0cW3jC8CgNoqGqhcHfc5EZE/GPUZMAb1PRsBzG3BeidkH7abbGc/JZUKPbdzvy04C3N4D7JCjugNqmXg1FKQAAAAA",
  },
  {
    name: "Iceland.",
    album: "dude primal",
    cover:
      "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/9d/4b/fb/9d4bfbfc-c80e-cf0b-f4d2-78a27ea9d97c/cover.jpg/600x600bb.jpg",
    single: false,
    fallback:
      "data:image/webp;base64,UklGRiACAABXRUJQVlA4IBQCAADwCwCdASoyADIAPqlMoEwmJCMiKhM6MMAVCWIA0AwU0V5PrB2C5b1v1HO9AeUcTQ4ihPHVuFdWr/EZkzWlLH7/FQd5PSzXlOXv78b153PfH/Vu5HQqQeIO1WUlJDIhn5qkdmlHlZvvAAD9A2WKvqdHmVA6ya5X/ggThNRRXUS8ud5M0ErRV/wpWe2QDLeISQAPGnD/5oCYQTTO75LWCbCthSVTAP79opNXGcz/jk/+c4uTN+S53WJVQsFLuhgdthVWdIH4fBKPw/EOIs0U8xmkxvWs5F0vUT3fTP9efubhqnLQ2U7SbZEU/ErRxHuNninJt1nUIzChjRbqepP5QV+R2zKxzzWzMA/nd29tDtVO9O338R/PJDgWBkctB/rG4n6l/EoFI7EhzNwCm2B1L3kDiZMYHX+o0o4qSg3Q0wtftifADqpesJylstPANmLOUzGePUX0RHAzHFny0mBHjL8D3j49s4HScobJS9T75Duk6yDdny+rUaD7mtkdHIZZeUdymo0+MwlxZRY+wtSX0cB6Rv3Q1aL1igYrK8vvOK7pvrhqRy99+cjwrGzJPWARXZOQllfUHQTiVlaUSO4bTdGPNnbxbOwltTJuUETKWhwFQLzNRn0WOMpPAp9PCqLuGV5buZBnrKnxYGL+m4CGOA4b+9gJ0tunqx/La6S8mRtKbHdesYazCPnJ3qmKohwBDrbAAAAA",
  },
  {
    name: "alpa01",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRiACAABXRUJQVlA4IBQCAADwCwCdASoyADIAPqlMoEwmJCMiKhM6MMAVCWIA0AwU0V5PrB2C5b1v1HO9AeUcTQ4ihPHVuFdWr/EZkzWlLH7/FQd5PSzXlOXv78b153PfH/Vu5HQqQeIO1WUlJDIhn5qkdmlHlZvvAAD9A2WKvqdHmVA6ya5X/ggThNRRXUS8ud5M0ErRV/wpWe2QDLeISQAPGnD/5oCYQTTO75LWCbCthSVTAP79opNXGcz/jk/+c4uTN+S53WJVQsFLuhgdthVWdIH4fBKPw/EOIs0U8xmkxvWs5F0vUT3fTP9efubhqnLQ2U7SbZEU/ErRxHuNninJt1nUIzChjRbqepP5QV+R2zKxzzWzMA/nd29tDtVO9O338R/PJDgWBkctB/rG4n6l/EoFI7EhzNwCm2B1L3kDiZMYHX+o0o4qSg3Q0wtftifADqpesJylstPANmLOUzGePUX0RHAzHFny0mBHjL8D3j49s4HScobJS9T75Duk6yDdny+rUaD7mtkdHIZZeUdymo0+MwlxZRY+wtSX0cB6Rv3Q1aL1igYrK8vvOK7pvrhqRy99+cjwrGzJPWARXZOQllfUHQTiVlaUSO4bTdGPNnbxbOwltTJuUETKWhwFQLzNRn0WOMpPAp9PCqLuGV5buZBnrKnxYGL+m4CGOA4b+9gJ0tunqx/La6S8mRtKbHdesYazCPnJ3qmKohwBDrbAAAAA",
  },
  {
    name: "Zombie Survival",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRgACAABXRUJQVlA4IPQBAADwCwCdASoyADIAPqlKnksmJCKhog7owBUJagDGAcDaHfF+S+QDrgvm4j8SnMS9IDzAecz0M3UPc+t7NZXge5ZpIqYF72TMrdO26Jz06pIhImdSvgzs+ql752aGkkEQA4nUP02KAA0fcAD+5vq0foMCv5yX8/opzstHp/VOd+qdNT/8/pZkFdsovZ+0ieDf/zlf99NuTuTv1rg7iZ3dAalZqkbaFTiQX16Dlu5Qv6PTcdJWFn7D/D1guHqY4gu2U8d17ZpV7pGuMHxG4IXAPHj91UIJEl+VOuAsuKOe0d6d7yDWpXLhl1nV2SYUA+N86iR54ICB2Noho96UWVAdqOozZZ3XqHYM8FfCV7ELqRkxcQ7ATjf5EBHm1dUYBjfxY8lZBs9jqqWk63VTyM0Itj9fta1IFb3ZUvNE22uwDip2AmAjp4XiCN/JV8NySvnjmsY/Q2p/m4NB6sQx06gsJ/QZlHrNkg5k7pZ50C/33uGE7ttNtYGxURgdcLOCjmSx551iHBwrziBhLhNdBVtBPBINYi0gE9HPGfSMXxu9GOiASsW0z9xe4BzI65nz9uhbwafe7NFhO8KUdtJYuF8SJrOJgs00+9ebKdqcTQ6VueHLJ76wXYGdZB/JzzegiEkiUUiEGZ1Fa8eufySUf435bzz9sfbwAA==",
  },
  {
    name: "тушь",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRiACAABXRUJQVlA4IBQCAADwCwCdASoyADIAPqlMoEwmJCMiKhM6MMAVCWIA0AwU0V5PrB2C5b1v1HO9AeUcTQ4ihPHVuFdWr/EZkzWlLH7/FQd5PSzXlOXv78b153PfH/Vu5HQqQeIO1WUlJDIhn5qkdmlHlZvvAAD9A2WKvqdHmVA6ya5X/ggThNRRXUS8ud5M0ErRV/wpWe2QDLeISQAPGnD/5oCYQTTO75LWCbCthSVTAP79opNXGcz/jk/+c4uTN+S53WJVQsFLuhgdthVWdIH4fBKPw/EOIs0U8xmkxvWs5F0vUT3fTP9efubhqnLQ2U7SbZEU/ErRxHuNninJt1nUIzChjRbqepP5QV+R2zKxzzWzMA/nd29tDtVO9O338R/PJDgWBkctB/rG4n6l/EoFI7EhzNwCm2B1L3kDiZMYHX+o0o4qSg3Q0wtftifADqpesJylstPANmLOUzGePUX0RHAzHFny0mBHjL8D3j49s4HScobJS9T75Duk6yDdny+rUaD7mtkdHIZZeUdymo0+MwlxZRY+wtSX0cB6Rv3Q1aL1igYrK8vvOK7pvrhqRy99+cjwrGzJPWARXZOQllfUHQTiVlaUSO4bTdGPNnbxbOwltTJuUETKWhwFQLzNRn0WOMpPAp9PCqLuGV5buZBnrKnxYGL+m4CGOA4b+9gJ0tunqx/La6S8mRtKbHdesYazCPnJ3qmKohwBDrbAAAAA",
  },
  {
    name: "Welcome to Королевство",
    album: "ZMod pt. 1",
    cover: null,
    single: false,
    fallback:
      "data:image/webp;base64,UklGRu4BAABXRUJQVlA4IOIBAAAwDQCdASoyADIAPqlMn0umJCKhog3YwBUJbAC0MeH+3dXdSTu3yAdOocDxS+oDbAeYD9ePWZ/oHUAf2vqAOfU9m0iNSPnLWY9nU8Z3Uldu16D4qAuyxcENP3ocY+cPkyhycU90JCv/khdYYVOKcBDcHoAA/t4CfeAlXIlJQ82sLuXiK7jr0rXZ+ydWkhB98LhK/O12VHgzYzY+zRh6gLO1L33VGVv3tALVj2wSeN6KTN0Atx9N/8jG4YpC8yHS3r6VQb0V8Cslj7fXX5IBUk4izdxyK6x9G6NeuP/K6vmUYVHsxSlvtkwp1NiWpV9Hbwkr9KCorJd+UuedaWKFLkh5Atqq6+oEHOG9P5PtwQx0Ikheh9l8/X/TY52MbBjNwHJEaJxQYOz+JZAgNVo5bjuNObVWG4qOZAeq3xJzNwsgN5cbN9UIrvh/X2JZJyYe5lZOQ1i1E+CPZolaNsqm9Z8z2fvR28FrboacnGiWz8rIFeQ+2iHwi0UK0awACCS6HoxvMPebsZa/D3mCaiWS7Nx+0eGIgUDPNPgj9PQxrYC47UCyIH6mzyoU6/7id8FTmZe7wMreYH71OY+F9rW+Mj5VaSmRBjbR3j0XYBCOqjP8R5ET1EVOSiPckA08IOieEAAAAA==",
  },
  {
    name: "Christy_Crystal_Creek",
    album: null,
    cover: null,
    single: null,
    fallback:
      "data:image/webp;base64,UklGRiACAABXRUJQVlA4IBQCAADwCwCdASoyADIAPqlMoEwmJCMiKhM6MMAVCWIA0AwU0V5PrB2C5b1v1HO9AeUcTQ4ihPHVuFdWr/EZkzWlLH7/FQd5PSzXlOXv78b153PfH/Vu5HQqQeIO1WUlJDIhn5qkdmlHlZvvAAD9A2WKvqdHmVA6ya5X/ggThNRRXUS8ud5M0ErRV/wpWe2QDLeISQAPGnD/5oCYQTTO75LWCbCthSVTAP79opNXGcz/jk/+c4uTN+S53WJVQsFLuhgdthVWdIH4fBKPw/EOIs0U8xmkxvWs5F0vUT3fTP9efubhqnLQ2U7SbZEU/ErRxHuNninJt1nUIzChjRbqepP5QV+R2zKxzzWzMA/nd29tDtVO9O338R/PJDgWBkctB/rG4n6l/EoFI7EhzNwCm2B1L3kDiZMYHX+o0o4qSg3Q0wtftifADqpesJylstPANmLOUzGePUX0RHAzHFny0mBHjL8D3j49s4HScobJS9T75Duk6yDdny+rUaD7mtkdHIZZeUdymo0+MwlxZRY+wtSX0cB6Rv3Q1aL1igYrK8vvOK7pvrhqRy99+cjwrGzJPWARXZOQllfUHQTiVlaUSO4bTdGPNnbxbOwltTJuUETKWhwFQLzNRn0WOMpPAp9PCqLuGV5buZBnrKnxYGL+m4CGOA4b+9gJ0tunqx/La6S8mRtKbHdesYazCPnJ3qmKohwBDrbAAAAA",
  },
  {
    name: "HBD22",
    album: "HBD22",
    cover:
      "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c9/b5/d7/c9b5d7f6-e567-ddb9-0ce3-ad620c13eaf3/cover.jpg/600x600bb.jpg",
    single: true,
    fallback:
      "data:image/webp;base64,UklGRk4BAABXRUJQVlA4IEIBAAAwCACdASoyADIAPqlUo00mJKMiJhVYoMAVCWkACqK3iDFav7TyifQ4uQnYYbZyEf2Kl0kAGJCOKNeu2NnzoajkeA6E1NGnSRYmAAD++TeMxqEcISR/1xezR7//7DPs1u7fnPde9elqvW/CzC/Wyurwqcoi8fXGOtvbqqPrrV71lLQ81Sm979X8FCcUIef7HwWB7PbtcSX7dRdPee+mZ9uP+VzeKY4/2McGu3OsaUPXNZvXWSnBtB/HUDn/+lR/3SO9SchU39ex0ZQb58vEs/udfmBY/Nyt1VzHBVs6mo1myjn9ks4kCKovCc4vlPwrWbmwXasAfcxgT0yLnM2ElZ6f2bIc5j9yKHfXoEEkvMjqEhdJXCRGqKv7pVKY0evsGnqyqTNapd5dNPNgoDPOauaK0ocsS2vF5gGkcj3AzgeKAAAA",
  },
];
